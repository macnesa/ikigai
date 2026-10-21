const PRODUCTION_SITE_URL = "https://www.weareikigai.co";

export function getSiteUrl() {
  return PRODUCTION_SITE_URL;
}

export function isIndexableProduction(siteUrl = getSiteUrl()) {
  if (siteUrl !== PRODUCTION_SITE_URL) {
    return false;
  }

  if (process.env.VERCEL_ENV) {
    return process.env.VERCEL_ENV === "production";
  }

  return true;
}

export function getIndexingMetadata(siteUrl = getSiteUrl()) {
  const indexable = isIndexableProduction(siteUrl);

  return {
    index: indexable,
    follow: indexable,
    googleBot: {
      index: indexable,
      follow: indexable,
    },
  };
}
