/**
 * The Lovable design linked to its own hand-written /docs/<slug> pages. On this site
 * the docs are Starlight, at different addresses: every docs link of the marketing
 * pages goes through this map, so a renamed docs page breaks in one place only.
 */
const DOCS: Record<string, string> = {
  index: "/docs/",
  "getting-started": "/guides/getting-started/",
  security: "/guides/security/",
  models: "/guides/models/",
  architecture: "/reference/architecture/",
  download: "/guides/download/",
  "local-computer": "/guides/local-computer/",
  engramma: "/docs/engramma/",
  "engramma-install": "/docs/engramma/install/",
  "engramma-connect": "/docs/engramma/connect/",
  totum: "/docs/totum/",
};

export function docsHref(slug: keyof typeof DOCS | string): string {
  const href = DOCS[slug];
  if (!href) throw new Error(`docsHref: no docs page mapped for "${slug}"`);
  return href;
}
