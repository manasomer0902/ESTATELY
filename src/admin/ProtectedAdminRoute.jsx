
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";

import { supabase } from "../lib/supabaseClient";

function ProtectedAdminRoute() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let active = true;

    const verifyAdmin = async () => {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;

        if (!session) {
          if (active) setStatus("unauthenticated");
          return;
        }

        const { data: profile, error: profileError } =
          await supabase
            .from("profiles")
            .select("role")
            .eq("id", session.user.id)
            .maybeSingle();

        if (profileError) throw profileError;

        if (!active) return;

        setStatus(
          profile?.role === "admin"
            ? "authorized"
            : "unauthorized"
        );
      } catch (error) {
        console.error("Admin verification failed:", error);

        if (active) setStatus("error");
      }
    };

    verifyAdmin();

    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return (
      <div className="admin-route-loading">
        <span>VERIFYING ADMIN ACCESS...</span>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return <Navigate to="/admin/login" replace />;
  }

  if (status === "unauthorized") {
    return <Navigate to="/" replace />;
  }

  if (status === "error") {
    return (
      <div className="admin-route-loading">
        <p>Unable to verify administrator access.</p>
        <button onClick={() => window.location.reload()}>
          Try again
        </button>
      </div>
    );
  }

  return <Outlet />;
}

export default ProtectedAdminRoute;
