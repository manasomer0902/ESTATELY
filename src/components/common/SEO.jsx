
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  SITE_CONFIG,
  DEFAULT_SEO,
  getAbsoluteUrl,
} from "../../config/seo";

function setMetaTag(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function removeMetaTag(attribute, key) {
  const element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  element?.remove();
}

function setCanonicalUrl(url) {
  let element = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!url) {
    element?.remove();
    removeMetaTag("property", "og:url");
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", url);
  setMetaTag("property", "og:url", url);
}

function SEO({
  title = DEFAULT_SEO.title,
  description = DEFAULT_SEO.description,
  image = "",
  type = DEFAULT_SEO.type,
  noIndex = true,
}) {
  const location = useLocation();

  useEffect(() => {
    const pageTitle = title.includes(SITE_CONFIG.name)
      ? title
      : `${title} | ${SITE_CONFIG.name}`;

    const pageUrl = getAbsoluteUrl(location.pathname);

    document.title = pageTitle;

    setMetaTag("name", "description", description);

    setMetaTag(
      "name",
      "robots",
      noIndex ? "noindex, nofollow" : "index, follow"
    );

    setMetaTag("property", "og:type", type);
    setMetaTag("property", "og:site_name", SITE_CONFIG.name);
    setMetaTag("property", "og:title", pageTitle);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:locale", SITE_CONFIG.locale);

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", pageTitle);
    setMetaTag("name", "twitter:description", description);

    if (image) {
      setMetaTag("property", "og:image", image);
      setMetaTag("name", "twitter:image", image);
    } else {
      removeMetaTag("property", "og:image");
      removeMetaTag("name", "twitter:image");
    }

    setCanonicalUrl(pageUrl);
  }, [
    title,
    description,
    image,
    type,
    noIndex,
    location.pathname,
  ]);

  return null;
}

export default SEO;
