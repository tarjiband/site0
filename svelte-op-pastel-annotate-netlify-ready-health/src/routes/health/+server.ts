import type { RequestHandler } from './$types';
export const GET: RequestHandler = async () => new Response('ok', { headers: { 'content-type': 'text/plain' } });
