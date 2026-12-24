
import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Star,
  Settings,
  ArrowUpRight,
  LogOut,
  AlertCircle,
  X,
} from "lucide-react";

import { supabase } from "../lib/supabaseClient";
import "./AdminLayout.css";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, path: "/admin" },
  { label: "Properties", icon: Building2, path: "/admin/properties" },
  { label: "Enquiries", icon: MessageSquare, path: "/admin/enquiries" },
  {
    label: "Customer Feedback",
    icon: Star,
    path: "/admin/feedback",
  },
];

function AdminLayout() {
  const navigate = useNavigate();

  const hasUnsavedChanges = useRef(false);
  const pendingAction = useRef(null);

  const [showDiscardModal, setShowDiscardModal] = useState(false);

  useEffect(() => {
    const markDirty = (event) => {
      if (event.target.closest?.(".property-form")) {
        hasUnsavedChanges.current = true;
      }
    };

    const markClean = () => {
      hasUnsavedChanges.current = false;
    };

    const handleBeforeUnload = (event) => {
      if (!hasUnsavedChanges.current) return;

      event.preventDefault();
      event.returnValue = "";
    };

    const handleNavigation = (event) => {
      if (!hasUnsavedChanges.current) return;

      const link = event.target.closest?.("a[href]");

      const protectedButton = event.target.closest?.(
        ".property-form-back, .property-form-cancel, .admin-logout-button"
      );

      if (!link && !protectedButton) return;

      if (link) {
        if (
          link.target === "_blank" ||
          link.hasAttribute("download")
        ) {
          return;
        }

        const destination = new URL(link.href, window.location.href);

        if (destination.href === window.location.href) return;
      }

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation?.();

      if (link) {
        pendingAction.current = {
          type: "navigate",
          href: link.href,
        };
      } else if (
        protectedButton.classList.contains("admin-logout-button")
      ) {
        pendingAction.current = { type: "logout" };
      } else {
        pendingAction.current = {
          type: "click",
          element: protectedButton,
        };
      }

      setShowDiscardModal(true);
    };

    document.addEventListener("input", markDirty, true);
    document.addEventListener("change", markDirty, true);
    document.addEventListener("click", handleNavigation, true);

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("estately:form-clean", markClean);

    return () => {
      document.removeEventListener("input", markDirty, true);
      document.removeEventListener("change", markDirty, true);
      document.removeEventListener("click", handleNavigation, true);

      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("estately:form-clean", markClean);
    };
  }, []);

  const keepEditing = () => {
    pendingAction.current = null;
    setShowDiscardModal(false);
  };

  const discardChanges = () => {
    const action = pendingAction.current;

    pendingAction.current = null;
    hasUnsavedChanges.current = false;
    setShowDiscardModal(false);

    if (!action) return;

    if (action.type === "navigate") {
      const destination = new URL(action.href, window.location.href);

      navigate(
        `${destination.pathname}${destination.search}${destination.hash}`
      );
    }

    if (action.type === "click") {
      action.element?.click();
    }

    if (action.type === "logout") {
      handleLogout();
    }
  };

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Admin logout failed:", error);
      window.alert("Unable to log out. Please try again.");
    }
  };

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <NavLink to="/admin" className="admin-brand">
          <span>
            ESTATELY<span className="admin-brand-dot">.</span>
          </span>
          <small>ADMINISTRATION</small>
        </NavLink>

        <div className="admin-sidebar-label">WORKSPACE</div>

        <nav className="admin-navigation">
          {navigation.map(({ label, icon: Icon, path, disabled }) => (
            <div key={label}>
              {disabled ? (
                <div className="admin-nav-item admin-nav-disabled">
                  <Icon size={18} strokeWidth={1.7} />
                  <span>{label}</span>
                  <small>SOON</small>
                </div>
              ) : (
                <NavLink
                  to={path}
                  end={path === "/admin"}
                  className={({ isActive }) =>
                    `admin-nav-item ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={18} strokeWidth={1.7} />
                  <span>{label}</span>
                </NavLink>
              )}
            </div>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-sidebar-label">PREFERENCES</div>

          <div className="admin-nav-item admin-nav-disabled">
            <Settings size={18} strokeWidth={1.7} />
            <span>Settings</span>
            <small>SOON</small>
          </div>

          <NavLink to="/" className="admin-back-link">
            <ArrowUpRight size={16} />
            View public website
          </NavLink>

          <button
            type="button"
            className="admin-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            Logout
          </button>

          <div className="admin-sidebar-footer">
            <span className="admin-status-dot" />
            ADMIN WORKSPACE
            <span>V1.0</span>
          </div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <span className="admin-topbar-mark">E.</span>
            <span>
              ESTATELY <span>/</span> ADMIN
            </span>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-topbar-status">
              <span className="admin-status-dot" />
              Workspace
            </span>
            <div className="admin-avatar">A</div>
          </div>
        </header>

        <motion.div
          className="admin-content"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* CUSTOM UNSAVED CHANGES MODAL */}
      <AnimatePresence>
        {showDiscardModal && (
          <motion.div
            className="admin-confirm-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                keepEditing();
              }
            }}
          >
            <motion.div
              className="admin-confirm-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="admin-confirm-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
            >
              <button
                type="button"
                className="admin-confirm-close"
                onClick={keepEditing}
                aria-label="Close confirmation"
              >
                <X size={17} />
              </button>

              <div className="admin-confirm-icon">
                <AlertCircle size={25} strokeWidth={1.5} />
              </div>

              <span className="admin-confirm-eyebrow">
                PROPERTY MANAGEMENT
              </span>

              <h2 id="admin-confirm-title">
                Unsaved Changes
              </h2>

              <p>
                You've made changes to this property that haven't been saved
                yet. Would you like to continue editing or discard them?
              </p>

              <div className="admin-confirm-actions">
                <button
                  type="button"
                  className="admin-confirm-keep"
                  onClick={keepEditing}
                >
                  Keep Editing
                </button>

                <button
                  type="button"
                  className="admin-confirm-discard"
                  onClick={discardChanges}
                >
                  Discard Changes
                </button>
              </div>

              <span className="admin-confirm-note">
                YOUR PROPERTY DETAILS ARE NOT SAVED YET
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminLayout;
