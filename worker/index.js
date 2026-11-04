import { handleContact, json } from './contact.js';

// Worker dostaje tylko żądania pod /api/* (`assets.run_worker_first` w wrangler.jsonc).
// Resztę strony Cloudflare serwuje z dist/ bez uruchamiania tego kodu.
export default {
  /**
   * @param {Request} request
   * @param {Record<string, any>} env
   */
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === '/api/contact') {
      return handleContact(request, env);
    }

    if (pathname.startsWith('/api/')) {
      return json({ ok: false, error: 'not-found' }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};
