
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  LockKeyhole,
} from "lucide-react";

import "./Navbar.css";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Properties", path: "/properties" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const menuVariants = {
  closed: {
    y: -15,
    transition: { duration: 0.25, ease: "easeInOut" },
  },
  open: {
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.08,
    },
  },
};

const linkVariants = {
  closed: { opacity: 0, x: -25 },
  open: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="navbar-container">
          <NavLink
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <span className="navbar-brand">
              ESTATELY<span className="navbar-logo-dot">.</span>
            </span>

            <span className="navbar-tagline">
              REAL ESTATE, REDEFINED.
            </span>
          </NavLink>

          <nav
            className="navbar-links"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {link.name}
                <span className="nav-link-line" />
              </NavLink>
            ))}
          </nav>

          <div className="navbar-actions">
            <NavLink
              to="/admin/login"
              className="navbar-admin-link"
              aria-label="Admin login"
            >
              <LockKeyhole size={14} />
              <span>Admin Login</span>
            </NavLink>

            <NavLink
              to="/properties"
              className="navbar-cta"
            >
              <span>Explore Properties</span>
              <ArrowUpRight size={17} />
            </NavLink>
          </div>

          <button
            className="navbar-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen ? "Close navigation" : "Open navigation"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                initial={{
                  opacity: 0,
                  rotate: -90,
                  scale: 0.7,
                }}
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: 90,
                  scale: 0.7,
                }}
                transition={{ duration: 0.2 }}
              >
                {menuOpen ? (
                  <X size={26} />
                ) : (
                  <Menu size={26} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-menu"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="mobile-menu-inner">
              <span className="mobile-menu-label">
                NAVIGATION
              </span>

              <nav aria-label="Mobile navigation">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    variants={linkVariants}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === "/"}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        `mobile-nav-link ${isActive ? "active" : ""}`
                      }
                    >
                      <span className="mobile-nav-number">
                        0{index + 1}
                      </span>

                      <span>{link.name}</span>

                      <ArrowUpRight size={20} />
                    </NavLink>
                  </motion.div>
                ))}

                <motion.div variants={linkVariants}>
                  <NavLink
                    to="/admin/login"
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `mobile-nav-link mobile-admin-link ${
                        isActive ? "active" : ""
                      }`
                    }
                  >
                    <span className="mobile-nav-number">06</span>

                    <span className="mobile-admin-link-label">
                      <LockKeyhole size={19} />
                      Admin Login
                    </span>

                    <ArrowUpRight size={20} />
                  </NavLink>
                </motion.div>
              </nav>

              <motion.div
                className="mobile-menu-footer"
                variants={linkVariants}
              >
                <span>ESTATELY</span>
                <span>REAL ESTATE, REDEFINED.</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
