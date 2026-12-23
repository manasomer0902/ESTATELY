
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Building2,
  MessageSquare,
  Star,
  Settings,
  ArrowUpRight,
  LogOut,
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
    </div>
  );
}

export default AdminLayout;
