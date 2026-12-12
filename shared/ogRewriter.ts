/**
 * Rewrites Open Graph & canonical URLs dynamically to match the live request origin,
 * ensuring WhatsApp / social crawlers receive an exact absolute https://.../og-card.jpg URL.
 */
export function rewriteOgResponse(response: Response, origin: string): Response {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const ogImageUrl = `${origin}/og-card.jpg`;
  const canonicalUrl = `${origin}/`;

  return new HTMLRewriter()
    .on('meta[property="og:url"]', {
      element(el) {
        el.setAttribute('content', canonicalUrl);
      },
    })
    .on('meta[property="og:image"]', {
      element(el) {
        el.setAttribute('content', ogImageUrl);
      },
    })
    .on('meta[property="og:image:secure_url"]', {
      element(el) {
        el.setAttribute('content', ogImageUrl);
      },
    })
    .on('meta[name="twitter:image"]', {
      element(el) {
        el.setAttribute('content', ogImageUrl);
      },
    })
    .on('link[rel="canonical"]', {
      element(el) {
        el.setAttribute('href', canonicalUrl);
      },
    })
    .transform(response);
}
