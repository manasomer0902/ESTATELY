
import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./Navbar";
import Footer from "./Footer";
import SEO from "../common/SEO";

import { PAGE_SEO } from "../../config/seo";
import properties from "../../data/properties";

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

function getPageSEO(pathname) {
  if (pathname.startsWith("/properties/")) {
    const slug = pathname.split("/").filter(Boolean).pop();

    const property = properties.find(
      (item) => item.slug === slug
    );

    if (!property || property.published !== true) {
      return {
        ...PAGE_SEO.notFound,
        noIndex: true,
      };
    }

    const rawDescription =
      `${property.description} Located in ${property.location}.`;

    const description =
      rawDescription.length > 160
        ? `${rawDescription.slice(0, 157).trimEnd()}...`
        : rawDescription;

    return {
      title: `${property.title} in ${property.city}`,
      description,
      image: property.image || "",
      noIndex: true,
    };
  }

  if (pathname === "/") {
    return PAGE_SEO.home;
  }

  if (pathname === "/properties") {
    return PAGE_SEO.properties;
  }

  if (pathname === "/about") {
    return PAGE_SEO.about;
  }

  if (pathname === "/services") {
    return PAGE_SEO.services;
  }

  if (pathname === "/contact") {
    return PAGE_SEO.contact;
  }

  return PAGE_SEO.notFound;
}

function MainLayout() {
  const { pathname } = useLocation();

  const pageSEO = getPageSEO(pathname);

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

export default MainLayout;
