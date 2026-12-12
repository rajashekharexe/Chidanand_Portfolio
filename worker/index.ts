import { rewriteOgResponse } from '../shared/ogRewriter';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const assetResponse = await env.ASSETS.fetch(request);
    return rewriteOgResponse(assetResponse, url.origin);
  },
};
