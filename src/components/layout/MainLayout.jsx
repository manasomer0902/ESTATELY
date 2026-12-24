
import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./Navbar";
import Footer from "./Footer";
import SEO from "../common/SEO";

import { PAGE_SEO } from "../../config/seo";
import { getPublishedPropertyBySlug } from "../../services/propertyService";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });
  }, [pathname]);

  return null;
}

function getStaticPageSEO(pathname) {
  if (pathname === "/") return PAGE_SEO.home;

  if (pathname === "/properties") return PAGE_SEO.properties;

  if (pathname === "/about") return PAGE_SEO.about;

  if (pathname === "/services") return PAGE_SEO.services;

  if (pathname === "/contact") return PAGE_SEO.contact;

  return PAGE_SEO.notFound;
}

function MainLayout() {
  const { pathname } = useLocation();

  const [dynamicSEO, setDynamicSEO] = useState(null);

  const isPropertyDetailsPage = pathname.startsWith("/properties/");

  useEffect(() => {
    let isMounted = true;

    const loadPropertySEO = async () => {
      if (!isPropertyDetailsPage) {
        setDynamicSEO(null);
        return;
      }

      const slug = pathname.split("/").filter(Boolean).pop();

      // Avoid showing the previous property's title while loading.
      setDynamicSEO({
        title: "Loading Property | ESTATELY",
        description: PAGE_SEO.properties.description,
        noIndex: true,
      });

      try {
        const property = await getPublishedPropertyBySlug(slug);

        if (!isMounted) return;

        if (!property) {
          setDynamicSEO({
            ...PAGE_SEO.notFound,
            noIndex: true,
          });
          return;
        }

        const rawDescription =
          `${property.description || ""} Located in ${property.location}.`;

        const description =
          rawDescription.length > 160
            ? `${rawDescription.slice(0, 157).trimEnd()}...`
            : rawDescription;

        setDynamicSEO({
          title: `${property.title} in ${property.city}`,
          description,
          image: property.image || "",
          noIndex: true,
        });
      } catch (error) {
        console.error("Property SEO loading failed:", error);

        if (isMounted) {
          setDynamicSEO({
            title: propertyTitleFallback(slug),
            description: PAGE_SEO.properties.description,
            noIndex: true,
          });
        }
      }
    };

    loadPropertySEO();

    return () => {
      isMounted = false;
    };
  }, [pathname, isPropertyDetailsPage]);

  const pageSEO = isPropertyDetailsPage
    ? dynamicSEO || {
        title: "Loading Property | ESTATELY",
        description: PAGE_SEO.properties.description,
        noIndex: true,
      }
    : getStaticPageSEO(pathname);

  return (
    <>
      <SEO
        title={pageSEO.title}
        description={pageSEO.description}
        image={pageSEO.image || ""}
        noIndex={pageSEO.noIndex ?? true}
      />

      <ScrollToTop />

      <Navbar />

      <Outlet />

      <Footer />
    </>
  );
}

function propertyTitleFallback(slug) {
  return "Property Details | ESTATELY";
}

export default MainLayout;
