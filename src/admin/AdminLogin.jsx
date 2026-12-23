
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";

import { supabase } from "../lib/supabaseClient";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) throw loginError;

      const { data: profile, error: profileError } =
        await supabase
          .from("profiles")
          .select("role")
          .eq("id", data.user.id)
          .maybeSingle();

      if (profileError) throw profileError;

      if (profile?.role !== "admin") {
        await supabase.auth.signOut();
        throw new Error(
          "You don't have administrator access to ESTATELY."
        );
      }

      navigate("/admin", { replace: true });
    } catch (err) {
      setError(
        err.message || "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="admin-login-page">
      <div className="admin-login-background" />

      <Link to="/" className="admin-login-back">
        <ArrowLeft size={16} />
        Back to website
      </Link>

      <section className="admin-login-card">
        <Link to="/" className="admin-login-brand">
          ESTATELY<span>.</span>
        </Link>

        <div className="admin-login-divider" />

        <div className="admin-login-heading">
          <span className="admin-login-eyebrow">
            PRIVATE ADMINISTRATION
          </span>

          <h1>Welcome back.</h1>

          <p>
            Sign in to access your ESTATELY management workspace.
          </p>
        </div>

        <form
          className="admin-login-form"
          onSubmit={handleSubmit}
        >
          <label htmlFor="admin-email">EMAIL ADDRESS</label>

          <div className="admin-login-input-wrap">
            <Mail size={17} />

            <input
              id="admin-email"
              type="email"
              placeholder="Enter your admin email"
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <label htmlFor="admin-password">PASSWORD</label>

          <div className="admin-login-input-wrap">
            <LockKeyhole size={17} />

            <input
              id="admin-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />

            <button
              type="button"
              className="admin-login-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={
                showPassword ? "Hide password" : "Show password"
              }
            >
              {showPassword ? (
                <EyeOff size={17} />
              ) : (
                <Eye size={17} />
              )}
            </button>
          </div>

          {error && (
            <p className="admin-login-error" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="admin-login-submit"
            disabled={loading}
          >
            {loading ? "SIGNING IN..." : "SIGN IN TO WORKSPACE"}
            {!loading && <ArrowUpRight size={17} />}
          </button>
        </form>

        <div className="admin-login-security">
          <LockKeyhole size={14} />
          <span>SECURE ADMINISTRATOR ACCESS</span>
        </div>
      </section>

      <p className="admin-login-copyright">
        © {new Date().getFullYear()} ESTATELY. ALL RIGHTS RESERVED.
      </p>
    </main>
  );
}

export default AdminLogin;
