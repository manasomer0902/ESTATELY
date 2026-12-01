
export const SITE_CONFIG = {
  name: "ESTATELY",
  tagline: "Real Estate, Redefined.",
  description:
    "Discover premium residential properties across Delhi NCR with ESTATELY. Explore luxury villas, apartments, penthouses and exceptional homes.",

  // Replace this after deploying to Vercel.
  // Example: https://your-project.vercel.app
  url: "",

  locale: "en_IN",
  language: "en",
  themeColor: "#141513",

  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
  },
};

export const DEFAULT_SEO = {
  title: "ESTATELY | Premium Real Estate in Delhi NCR",
  description: SITE_CONFIG.description,
  type: "website",
};

export const PAGE_SEO = {
  home: {
    title: "Luxury Real Estate in Delhi NCR",
    description:
      "Explore exceptional residential properties across Delhi NCR with ESTATELY. Discover premium homes, villas, apartments and penthouses.",
  },

  properties: {
    title: "Explore Premium Properties in Delhi NCR",
    description:
      "Browse premium residential properties across Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad.",
  },

  about: {
    title: "About ESTATELY | Real Estate, Redefined",
    description:
      "Discover the ESTATELY approach to premium real estate and refined property experiences across Delhi NCR.",
  },

  services: {
    title: "Our Real Estate Services | ESTATELY",
    description:
      "Explore ESTATELY's real estate services and discover a more refined approach to property experiences.",
  },

  contact: {
    title: "Contact ESTATELY | Get in Touch",
    description:
      "Connect with ESTATELY for enquiries about premium residential properties across Delhi NCR.",
  },

  notFound: {
    title: "Page Not Found | ESTATELY",
    description:
      "The page you're looking for could not be found. Explore premium properties with ESTATELY.",
  },
};

export function getAbsoluteUrl(path = "/") {
  if (!SITE_CONFIG.url) return "";

  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  return `${baseUrl}${cleanPath}`;
}
