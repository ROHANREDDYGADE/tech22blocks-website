interface ContactPayload {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  service?: string;
  budget?: string;
  message?: string;
  submittedAt?: string;
  source?: string;
  botcheck?: boolean;
}

interface PagesFunctionContext {
  request: Request;
  env: {
    GOOGLE_SHEET_SCRIPT_URL?: string;
  };
}

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  try {
    const { hostname } = new URL(origin);
    return (
      hostname === 'tech22blocks.in' ||
      hostname === 'www.tech22blocks.in' ||
      hostname.endsWith('.pages.dev') ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

export async function onRequestPost(context: PagesFunctionContext): Promise<Response> {
  const { request, env } = context;

  if (!isAllowedOrigin(request.headers.get('Origin'))) {
    return new Response(JSON.stringify({ ok: false, error: 'Forbidden origin' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const sheetUrl = env.GOOGLE_SHEET_SCRIPT_URL?.trim();
  if (!sheetUrl) {
    return new Response(JSON.stringify({ ok: false, error: 'Google Sheet webhook not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON payload' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (body.botcheck) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const name = (body.name || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();
  const message = (body.message || '').trim();

  if (!name || !email || !phone || !message) {
    return new Response(JSON.stringify({ ok: false, error: 'Missing required fields' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const upstream = await fetch(sheetUrl, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        name,
        email,
        company: (body.company || '').trim() || 'Not specified',
        phone,
        service: (body.service || '').trim() || 'General Inquiry',
        budget: (body.budget || '').trim() || 'Not specified',
        message,
        submittedAt: body.submittedAt || new Date().toISOString(),
        source: body.source || 'Tech22Blocks Website Contact Form',
      }),
    });

    if (!upstream.ok) {
      return new Response(JSON.stringify({ ok: false, error: 'Upstream Sheet error' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Failed to reach Google Apps Script' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
