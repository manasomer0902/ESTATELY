
import { useCallback, useEffect, useState } from "react";

import {
  Settings,
  Building2,
  Phone,
  Share2,
  Search,
  LockKeyhole,
  Save,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  getSiteSettings,
  updateSiteSettings,
  updateAdminPassword,
  DEFAULT_SITE_SETTINGS,
} from "../services/settingsService";

import "./AdminSettings.css";

const sections = [
  { id: "general", label: "General", icon: Building2 },
  { id: "contact", label: "Contact", icon: Phone },
  { id: "social", label: "Social Media", icon: Share2 },
  { id: "seo", label: "SEO", icon: Search },
  { id: "security", label: "Security", icon: LockKeyhole },
];

function AdminSettings() {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS);
  const [activeSection, setActiveSection] = useState("general");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [passwords, setPasswords] = useState({
    current: "",
    password: "",
    confirm: "",
  });

  const loadSettings = useCallback(async () => {
    setError("");

    try {
      const result = await getSiteSettings();
      setSettings(result.settings);
    } catch (err) {
      console.error("Settings loading failed:", err);
      setError("Unable to load settings. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      void loadSettings();
    });
  }, [loadSettings]);

  const updateField = (section, field, value) => {
    setSettings((current) => ({
      ...current,
      [section]: {
        ...current[section],
        [field]: value,
      },
    }));

    setMessage("");
    setError("");
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      await updateSiteSettings(settings);
      window.dispatchEvent(new Event("estately:settings-updated"));
      setMessage("Your website settings have been saved successfully.");
    } catch (err) {
      console.error("Settings saving failed:", err);
      setError("Unable to save settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordUpdate = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!passwords.current) {
      setError("Please enter your current password.");
      return;
    }

    if (passwords.password.length < 8) {
      setError("Your new password must contain at least 8 characters.");
      return;
    }

    if (passwords.password !== passwords.confirm) {
      setError("Your passwords do not match.");
      return;
    }

    if (passwords.current === passwords.password) {
      setError("Your new password must be different from your current password.");
      return;
    }

    setSaving(true);

    try {
      await updateAdminPassword(
        passwords.current,
        passwords.password
      );

      setPasswords({
        current: "",
        password: "",
        confirm: "",
      });

      setMessage("Administrator password updated successfully.");
    } catch (err) {
      console.error("Password update failed:", err);
      setError(err.message || "Unable to update your password.");
    } finally {
      setSaving(false);
    }
  };

  const field = (section, key, label, options = {}) => (
    <div className="settings-field" key={key}>
      <label htmlFor={`${section}-${key}`}>{label}</label>
      {options.multiline ? (
        <textarea
          id={`${section}-${key}`}
          value={settings[section][key]}
          maxLength={options.maxLength || 1000}
          rows={4}
          onChange={(event) =>
            updateField(section, key, event.target.value)
          }
        />
      ) : (
        <input
          id={`${section}-${key}`}
          type={options.type || "text"}
          value={settings[section][key]}
          maxLength={options.maxLength || 255}
          onChange={(event) =>
            updateField(section, key, event.target.value)
          }
        />
      )}
      {options.hint && (
        <small>{options.hint}</small>
      )}
    </div>
  );

  const sectionContent = {
    general: (
      <>
        <div className="settings-section-heading">
          <span>BRAND INFORMATION</span>
          <h2>General Settings</h2>
          <p>Manage your website identity and business information.</p>
        </div>
        <div className="settings-grid">
          {field("general", "siteName", "Website Name")}
          {field("general", "tagline", "Brand Tagline")}
          {field("general", "serviceRegion", "Service Region")}
          {field("general", "description", "Website Description", {
            multiline: true,
          })}
        </div>
      </>
    ),
    contact: (
      <>
        <div className="settings-section-heading">
          <span>BUSINESS COMMUNICATION</span>
          <h2>Contact Information</h2>
          <p>Manage the contact details displayed on your website.</p>
        </div>
        <div className="settings-grid">
          {field("contact", "email", "Business Email", { type: "email" })}
          {field("contact", "phone", "Phone Number")}
          {field("contact", "whatsapp", "WhatsApp Number", {
            hint: "Include country code, without the + symbol.",
          })}
          {field("contact", "address", "Business Address")}
        </div>
      </>
    ),
    social: (
      <>
        <div className="settings-section-heading">
          <span>ONLINE PRESENCE</span>
          <h2>Social Media</h2>
          <p>Manage your business social media profiles.</p>
        </div>
        <div className="settings-grid">
          {field("social", "instagram", "Instagram URL", { type: "url" })}
          {field("social", "facebook", "Facebook URL", { type: "url" })}
          {field("social", "linkedin", "LinkedIn URL", { type: "url" })}
        </div>
      </>
    ),
    seo: (
      <>
        <div className="settings-section-heading">
          <span>SEARCH VISIBILITY</span>
          <h2>SEO Settings</h2>
          <p>Manage the default search engine information for ESTATELY.</p>
        </div>
        <div className="settings-grid settings-grid-single">
          {field("seo", "title", "Default SEO Title", {
            maxLength: 70,
          })}
          {field("seo", "description", "Default Meta Description", {
            multiline: true,
            maxLength: 160,
          })}
        </div>
      </>
    ),
    security: (
      <>
        <div className="settings-section-heading">
          <span>ACCOUNT PROTECTION</span>
          <h2>Security Settings</h2>
          <p>Update the password used to access your administrator account.</p>
        </div>
        <form
          className="settings-password-form"
          onSubmit={handlePasswordUpdate}
        >

          <div className="settings-field">
            <label htmlFor="current-password">Current Password</label>
            <input
              id="current-password"
              type="password"
              autoComplete="current-password"
              value={passwords.current}
              onChange={(event) =>
                setPasswords((current) => ({
                  ...current,
                  current: event.target.value,
                }))
              }
              required
            />
          </div>
          <div className="settings-field">
            <label htmlFor="new-password">New Password</label>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={passwords.password}
              onChange={(event) =>
                setPasswords((current) => ({
                  ...current,
                  password: event.target.value,
                }))
              }
              required
            />
          </div>
          <div className="settings-field">
            <label htmlFor="confirm-password">Confirm New Password</label>
            <input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              minLength={8}
              value={passwords.confirm}
              onChange={(event) =>
                setPasswords((current) => ({
                  ...current,
                  confirm: event.target.value,
                }))
              }
              required
            />
          </div>
          <button className="settings-save-button" disabled={saving}>
            <LockKeyhole size={16} />
            {saving ? "UPDATING..." : "UPDATE PASSWORD"}
          </button>
        </form>
      </>
    ),
  };

  if (loading) {
    return (
      <div className="admin-settings-loading">
        <RefreshCw size={20} />
        Loading settings...
      </div>
    );
  }

  return (
    <div className="admin-settings">
      <div className="admin-settings-heading">
        <div>
          <span className="admin-eyebrow">WORKSPACE PREFERENCES</span>
          <h1>Settings</h1>
          <p>Manage your ESTATELY website and administrator preferences.</p>
        </div>
        <div className="admin-settings-mark">
          <Settings size={17} />
          CONTROL CENTRE
        </div>
      </div>

      {error && (
        <div className="settings-notice is-error" role="alert">
          <AlertCircle size={17} />
          {error}
        </div>
      )}

      {message && (
        <div className="settings-notice is-success" role="status">
          <CheckCircle2 size={17} />
          {message}
        </div>
      )}

      <div className="admin-settings-layout">
        <nav className="settings-navigation" aria-label="Settings sections">
          {sections.map(({ id, label, icon: Icon }) => (
            <button
              type="button"
              key={id}
              className={activeSection === id ? "active" : ""}
              onClick={() => {
                setActiveSection(id);
                setError("");
                setMessage("");
              }}
            >
              <Icon size={17} />
              {label}
            </button>
          ))}
        </nav>

        <section className="settings-panel">
          {activeSection === "security" ? (
            sectionContent.security
          ) : (
            <form onSubmit={handleSave}>
              {sectionContent[activeSection]}
              <div className="settings-panel-footer">
                <span>Changes are saved to your live database.</span>
                <button
                  type="submit"
                  className="settings-save-button"
                  disabled={saving}
                >
                  <Save size={16} />
                  {saving ? "SAVING..." : "SAVE CHANGES"}
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}

export default AdminSettings;
