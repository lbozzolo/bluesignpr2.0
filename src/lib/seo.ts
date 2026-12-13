// Shared SEO helpers: canonical URLs, Open Graph / Twitter tags and JSON-LD.
export const SITE_URL = "https://bluesignpr.com";
export const SITE_NAME = "Blue Sign PR";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

/** Absolute URL for a site path, with the trailing slash the static build serves. */
export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "/" : `${path.replace(/\/$/, "")}/`}`;

export function pageHead({
  path,
  title,
  description,
  ogDescription = description,
  jsonLd = [],
}: {
  path: string;
  title: string;
  description: string;
  ogDescription?: string;
  jsonLd?: object[];
}) {
  const url = absoluteUrl(path);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: ogDescription },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:locale", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: ogDescription },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: jsonLd.map((data) => ({ type: "application/ld+json", children: JSON.stringify(data) })),
  };
}

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: "Bluesignpr",
  slogan: "Your consultancy group. Because the most important part of us, it is you.",
  description:
    "Blue Sign PR is an international consultancy group based in the United Kingdom. Its network of consultants offers business solutions, strategic investments, policy consultancy, institutional relations, cultural management, VIP services and national development advice in more than 20 countries.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/bluesignpr-logo.webp`,
  image: OG_IMAGE,
  email: "ceo@bluesignpr.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "29 Howard Street",
    addressLocality: "North Shields",
    addressRegion: "Tyne & Wear",
    postalCode: "NE30 1AR",
    addressCountry: "GB",
  },
  areaServed: ["Europe", "North America", "Latin America", "Caribbean", "Africa", "Middle East", "India", "Australia", "Oceania"],
  knowsAbout: [
    "International business consultancy",
    "Public relations and events",
    "Establishing companies overseas",
    "International finance and tax advice",
    "Strategic investments",
    "Institutional and government relations",
    "Geostrategy",
    "Art market and cultural management",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

export const orgRef = { "@id": ORG_ID };
