
import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import { NavLink } from "react-router-dom";

import { useSiteSettings } from "../../hooks/useSiteSettings";

import "./Footer.css";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "About Us", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const propertyLinks = [
  { label: "Apartments", href: "/properties?type=Apartment" },
  { label: "Luxury Villas", href: "/properties?type=Villa" },
  { label: "Independent Homes", href: "/properties?type=Independent+House" },
  { label: "Penthouses", href: "/properties?type=Penthouse" },
];

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
    >
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8h3.4Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
    >
      <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9h3.6v12H3.4V9Zm5.8 0h3.5v1.6h.1A3.8 3.8 0 0 1 16.2 8c3.7 0 4.4 2.4 4.4 5.5V21H17v-6.7c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5V21H9.2V9Z" />
    </svg>
  );
}

function Footer() {
  const settings = useSiteSettings();

  const socialLinks = [
    {
      label: "Instagram",
      url: settings.social.instagram,
      icon: InstagramIcon,
    },
    {
      label: "Facebook",
      url: settings.social.facebook,
      icon: FacebookIcon,
    },
    {
      label: "LinkedIn",
      url: settings.social.linkedin,
      icon: LinkedinIcon,
    },
  ].filter(({ url }) => url?.trim());

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <NavLink to="/" className="footer-logo">
              {settings.general.siteName}
              <span>.</span>
            </NavLink>

            <p className="footer-tagline">
              {settings.general.tagline}
            </p>

            <p className="footer-description">
              {settings.general.description}
            </p>

            <div className="footer-socials">
              {socialLinks.map(({ label, url, icon: Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-links-column">
            <h3>EXPLORE</h3>

            {quickLinks.map((link) => (
              <NavLink key={link.label} to={link.href}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="footer-links-column">
            <h3>PROPERTY TYPES</h3>

            {propertyLinks.map((link) => (
              <NavLink key={link.label} to={link.href}>
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="footer-contact-column">
            <h3>GET IN TOUCH</h3>

            <p>
              <MapPin size={17} />
              <span>Serving {settings.general.serviceRegion}</span>
            </p>

            {settings.contact.email && (
              <a
                href={`mailto:${settings.contact.email}`}
              >
                <Mail size={17} />
                <span>{settings.contact.email}</span>
              </a>
            )}

            {settings.contact.phone && (
              <a
                href={`tel:${settings.contact.phone.replace(/[^\d+]/g, "")}`}
              >
                <Phone size={17} />
                <span>{settings.contact.phone}</span>
              </a>
            )}

            <NavLink to="/contact" className="footer-contact-link">
              CONTACT ESTATELY
              <ArrowUpRight size={16} />
            </NavLink>
          </div>
        </div>

        <div className="footer-newsletter-note">
          <div>
            <span>LOOKING FOR YOUR NEXT ADDRESS?</span>
            <p>Let's help you explore the possibilities.</p>
          </div>

          <NavLink to="/properties">
            EXPLORE PROPERTIES
            <ArrowUpRight size={17} />
          </NavLink>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {settings.general.siteName}. ALL RIGHTS RESERVED.
          </span>

          <NavLink to="/" className="footer-back-top">
            BACK TO TOP
            <ArrowUp size={15} />
          </NavLink>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
