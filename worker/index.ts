/**
 * The Cloudflare Worker in front of the built site (dist/). Page requests pass through it (the fingerprinted
 * files under /_astro/ and the icon go straight to the asset server, free; see wrangler.jsonc), so it can:
 *
 *  1. send www.kesireddykishore.com to kesireddykishore.com, keeping the path;
 *  2. close the site for maintenance: when the MAINTENANCE_MODE variable is "on" (set in the Cloudflare
 *     dashboard: Workers & Pages → portfolio-website → Settings → Variables and Secrets), every page answers
 *     with the maintenance page and a 503, which tells search engines the outage is temporary.
 *     Set it to "off" (or delete it) and the site is back at once; no rebuild or push is needed.
 */

interface Env {
  /** The built site, uploaded with the Worker (wrangler.jsonc → assets) */
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** "on" closes the site; anything else, or no value, keeps it open */
  MAINTENANCE_MODE?: string;
}

const APEX = 'kesireddykishore.com';

// The maintenance page's own styles, fonts and icon must still load while everything else is closed
const ALWAYS_OPEN = [/^\/_astro\//, /^\/favicon\.svg$/, /^\/robots\.txt$/];

const isOn = (value: string | undefined) => ['on', 'true', '1', 'yes'].includes((value ?? '').trim().toLowerCase());

async function maintenance(request: Request, env: Env): Promise<Response> {
  const headers = {
    'Cache-Control': 'no-store',
    'Retry-After': '3600',
    'X-Robots-Tag': 'noindex',
  };
  const page = await env.ASSETS.fetch(new Request(new URL('/maintenance/', request.url), { method: 'GET' }));

  if (!page.ok) {
    return new Response('The site is being updated. Please check back shortly.', {
      status: 503,
      headers: { ...headers, 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  return new Response(request.method === 'HEAD' ? null : page.body, {
    status: 503,
    headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === `www.${APEX}`) {
      url.hostname = APEX;
      return Response.redirect(url.toString(), 301);
    }

    if (isOn(env.MAINTENANCE_MODE) && !ALWAYS_OPEN.some((rule) => rule.test(url.pathname))) {
      return maintenance(request, env);
    }

    return env.ASSETS.fetch(request);
  },
};
