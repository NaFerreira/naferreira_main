import { fallback, matchFaq, systemInstruction, type Lang } from './faq';

interface RateLimitBinding {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

interface Env {
  /** Segredo: cadastrado com `wrangler secret put GEMINI_API_KEY`. */
  GEMINI_API_KEY: string;
  GEMINI_MODEL: string;
  /** Origens liberadas, separadas por vírgula. */
  ALLOWED_ORIGINS: string;
  CHAT_RATE_LIMITER: RateLimitBinding;
}

const MAX_MESSAGE = 600;
const MAX_BODY_BYTES = 4096;
const GEMINI_TIMEOUT_MS = 20_000;
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/interactions';

const allowedOrigins = (env: Env) =>
  (env.ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

function corsHeaders(origin: string, env: Env): Record<string, string> {
  // Sem cabeçalho de permissão o navegador bloqueia a leitura: é assim que a
  // origem não autorizada é recusada.
  if (!origin || !allowedOrigins(env).includes(origin)) {
    return { Vary: 'Origin' };
  }

  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}

function json(body: unknown, status: number, headers: Record<string, string>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, 'content-type': 'application/json; charset=utf-8' },
  });
}

function log(lang: string, status: number) {
  // Sem o texto da pergunta e sem endereço de rede completo.
  console.log(JSON.stringify({ at: new Date().toISOString(), lang, status }));
}

/** Extrai o texto da resposta da Interactions API. */
function extractReply(data: unknown): string {
  const payload = data as {
    output_text?: unknown;
    steps?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
  };

  if (typeof payload?.output_text === 'string' && payload.output_text.trim()) {
    return payload.output_text.trim();
  }

  const parts: string[] = [];
  for (const step of payload?.steps ?? []) {
    if (step?.type !== 'model_output') continue;
    for (const part of step.content ?? []) {
      if (part?.type === 'text' && typeof part.text === 'string') parts.push(part.text);
    }
  }

  return parts.join('').trim();
}

async function askGemini(message: string, lang: Lang, env: Env): Promise<string> {
  const response = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-goog-api-key': env.GEMINI_API_KEY,
    },
    body: JSON.stringify({
      model: env.GEMINI_MODEL || 'gemini-4-hydrogen',
      // Sem estado no servidor: a conversa vive só na aba do visitante.
      store: false,
      system_instruction: systemInstruction(),
      input: message,
      generation_config: {
        // FAQ curto não precisa de raciocínio profundo: menos espera e menos cota.
        thinking_level: 'low',
        max_output_tokens: 512,
      },
    }),
    signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`gemini_${response.status}`);
  }

  return extractReply(await response.json());
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') ?? '';
    const cors = corsHeaders(origin, env);

    if (request.method === 'OPTIONS') {
      // Origem não liberada recebe 403 também no preflight.
      return new Response(null, { status: origin && !allowedOrigins(env).includes(origin) ? 403 : 204, headers: cors });
    }

    // Além do CORS, recusa no servidor quem manda Origin de outro site.
    if (origin && !allowedOrigins(env).includes(origin)) {
      log('none', 403);
      return json({ error: 'forbidden_origin' }, 403, cors);
    }

    // País do visitante para o site escolher o idioma inicial.
    if (request.method === 'GET' && url.pathname === '/geo') {
      const botPattern =
        /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|whatsapp|telegram|twitterbot|linkedinbot|lighthouse/i;
      const userAgent = request.headers.get('user-agent') ?? '';
      const cf = (request as unknown as { cf?: { country?: string } }).cf;
      const raw = cf?.country ?? request.headers.get('CF-IPCountry') ?? '';
      // XX = desconhecido, T1 = Tor: melhor não redirecionar do que adivinhar.
      const country = botPattern.test(userAgent) || !raw || raw === 'XX' || raw === 'T1' ? null : raw;
      return json({ country }, 200, { ...cors, 'Cache-Control': 'private, max-age=300' });
    }

    if (request.method !== 'POST' || url.pathname !== '/chat') {
      log('none', 404);
      return json({ error: 'not_found' }, 404, cors);
    }

    const declared = Number(request.headers.get('content-length') ?? '0');
    if (declared > MAX_BODY_BYTES) {
      log('none', 413);
      return json({ error: 'body_too_large' }, 413, cors);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      log('none', 413);
      return json({ error: 'body_too_large' }, 413, cors);
    }

    let body: { message?: unknown; lang?: unknown };
    try {
      body = JSON.parse(raw);
    } catch {
      log('none', 400);
      return json({ error: 'invalid_json' }, 400, cors);
    }

    const message = typeof body.message === 'string' ? body.message.trim() : '';
    if (!message) {
      log('none', 400);
      return json({ error: 'empty_message' }, 400, cors);
    }

    if (message.length > MAX_MESSAGE) {
      log('none', 413);
      return json({ error: 'message_too_long' }, 413, cors);
    }

    const lang: Lang = body.lang === 'en' ? 'en' : 'pt-BR';

    const { success } = await env.CHAT_RATE_LIMITER.limit({
      key: request.headers.get('CF-Connecting-IP') ?? 'unknown',
    });

    if (!success) {
      log(lang, 429);
      return new Response(
        JSON.stringify({ error: 'rate_limited', reply: fallback[lang], lang }),
        {
          status: 429,
          headers: { ...cors, 'content-type': 'application/json; charset=utf-8', 'Retry-After': '60' },
        },
      );
    }

    // Atalho local: pergunta que bate com o FAQ não chama o Gemini nem gasta cota.
    const shortcut = matchFaq(message, lang);
    if (shortcut) {
      log(lang, 200);
      return json({ reply: shortcut, lang, source: 'faq' }, 200, cors);
    }

    if (!env.GEMINI_API_KEY) {
      // Falha de configuração: registra sem expor detalhe.
      log(lang, 502);
      return json({ error: 'upstream_unavailable' }, 502, cors);
    }

    try {
      const reply = await askGemini(message, lang, env);
      log(lang, 200);
      return json({ reply: reply || fallback[lang], lang }, 200, cors);
    } catch (error) {
      // Cota diária do plano grátis esgotada (20 req/dia): melhor encaminhar
      // ao WhatsApp do que mostrar erro sem saída.
      if (error instanceof Error && error.message === 'gemini_429') {
        log(lang, 200);
        return json({ reply: fallback[lang], lang }, 200, cors);
      }
      log(lang, 502);
      return json({ error: 'upstream_unavailable' }, 502, cors);
    }
  },
};
