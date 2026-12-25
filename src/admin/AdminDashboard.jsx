
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  MessageSquare,
  Star,
  Clock3,
  Sparkles,
  RefreshCw,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Activity,
} from "lucide-react";

import { supabase } from "../lib/supabaseClient";
import { getProperties } from "../services/propertyService";
import { getEnquiries } from "../services/enquiryService";
import { getAllFeedback } from "../services/feedbackService";

import "./AdminDashboard.css";

const formatDate = (value) => {
  if (!value) return "Date unavailable";

  return new Date(value).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getRelativeTime = (value) => {
  if (!value) return "Recently";

  const difference = Date.now() - new Date(value).getTime();

  if (!Number.isFinite(difference)) return "Recently";

  const minutes = Math.floor(difference / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;

  return formatDate(value);
};

function AdminDashboard() {
  const [properties, setProperties] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [feedback, setFeedback] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  const loadDashboard = useCallback(async (manual = false) => {
    if (manual) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError("");

    try {
      const [propertyData, enquiryData, feedbackData] =
        await Promise.all([
          getProperties(),
          getEnquiries(),
          getAllFeedback(),
        ]);

      setProperties(propertyData);
      setEnquiries(enquiryData);
      setFeedback(feedbackData);
      setLastUpdated(new Date());
    } catch (loadError) {
      console.error("Admin dashboard loading failed:", loadError);
      setError(
        "Unable to load dashboard information. Please refresh and try again."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();

    const channel = supabase
      .channel("admin-dashboard-live")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "properties",
        },
        () => loadDashboard()
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "enquiries",
        },
        () => loadDashboard()
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "feedback",
        },
        () => loadDashboard()
      )
      .subscribe((status) => {
        if (status === "CHANNEL_ERROR") {
          console.error("Admin dashboard realtime connection failed.");
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadDashboard]);

  const publishedProperties = properties.filter(
    (property) => property.published === true
  ).length;

  const unpublishedProperties = properties.length - publishedProperties;

  const newEnquiries = enquiries.filter(
    (enquiry) => enquiry.status === "new"
  ).length;

  const contactedEnquiries = enquiries.filter(
    (enquiry) => enquiry.status === "contacted"
  ).length;

  const pendingFeedback = feedback.filter(
    (item) => item.status === "pending"
  ).length;

  const approvedFeedback = feedback.filter(
    (item) => item.status === "approved"
  ).length;

  const recentActivity = useMemo(() => {
    const propertyActivities = properties.map((property) => ({
      id: `property-${property.id}`,
      type: "property",
      title: property.title || "Property listing",
      description: property.published
        ? "Property published"
        : "Property saved as unpublished",
      date: property.created_at || property.createdAt,
      icon: Building2,
    }));

    const enquiryActivities = enquiries.map((enquiry) => ({
      id: `enquiry-${enquiry.id}`,
      type: "enquiry",
      title: enquiry.name || "Customer enquiry",
      description: `New ${enquiry.enquiry_type || "general"} enquiry`,
      date: enquiry.created_at,
      icon: MessageSquare,
    }));

    const feedbackActivities = feedback.map((item) => ({
      id: `feedback-${item.id}`,
      type: "feedback",
      title: item.name || "Customer feedback",
      description:
        item.status === "approved"
          ? "Feedback approved"
          : item.status === "rejected"
            ? "Feedback rejected"
            : "Feedback awaiting approval",
      date: item.created_at,
      icon: Star,
    }));

    return [
      ...propertyActivities,
      ...enquiryActivities,
      ...feedbackActivities,
    ]
      .filter((activity) => activity.date)
      .sort(
        (a, b) =>
          new Date(b.date).getTime() - new Date(a.date).getTime()
      )
      .slice(0, 8);
  }, [properties, enquiries, feedback]);

  const overviewCards = [
    {
      label: "Total Properties",
      value: properties.length,
      note: `${publishedProperties} published · ${unpublishedProperties} unpublished`,
      icon: Building2,
    },
    {
      label: "Customer Enquiries",
      value: enquiries.length,
      note: `${newEnquiries} new · ${contactedEnquiries} contacted`,
      icon: MessageSquare,
    },
    {
      label: "Customer Feedback",
      value: feedback.length,
      note: `${pendingFeedback} pending · ${approvedFeedback} approved · ${
        feedback.filter((item) => item.status === "rejected").length
      } rejected`,
      icon: Star,
    },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-heading">
        <div>
          <span className="admin-eyebrow">OVERVIEW</span>
          <h1>Welcome to your workspace.</h1>
          <p>
            Monitor your property inventory and customer activity
            from one place.
          </p>
        </div>

        <div className="admin-dashboard-heading-actions">
          <div className="admin-date-label">
            <Sparkles size={15} />
            ESTATELY ADMIN
          </div>

          <button
            type="button"
            className="admin-dashboard-refresh"
            onClick={() => loadDashboard(true)}
            disabled={loading || refreshing}
          >
            <RefreshCw
              size={15}
              className={refreshing ? "admin-refresh-spinning" : ""}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>
      </div>

      {error && (
        <div className="admin-dashboard-error" role="alert">
          <AlertCircle size={17} />
          <span>{error}</span>
          <button
            type="button"
            onClick={() => loadDashboard(true)}
          >
            Try again
          </button>
        </div>
      )}

      <div className="admin-overview-grid">
        {overviewCards.map(({ label, value, note, icon: Icon }, index) => (
          <motion.article
            className="admin-overview-card"
            key={label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
          >
            <div className="admin-overview-card-top">
              <span>{label}</span>
              <Icon size={19} strokeWidth={1.5} />
            </div>

            <strong>
              {loading ? "—" : value.toLocaleString("en-IN")}
            </strong>

            <p>{loading ? "Loading live data..." : note}</p>
          </motion.article>
        ))}
      </div>

      <div className="admin-dashboard-summary-grid">
        <article className="admin-dashboard-summary-card">
          <span>PROPERTY INVENTORY</span>
          <strong>
            {loading ? "—" : `${publishedProperties} / ${properties.length}`}
          </strong>
          <p>Published properties</p>
        </article>

        <article className="admin-dashboard-summary-card">
          <span>ENQUIRY FOLLOW-UP</span>
          <strong>{loading ? "—" : newEnquiries}</strong>
          <p>Enquiries requiring attention</p>
        </article>

        <article className="admin-dashboard-summary-card">
          <span>FEEDBACK MODERATION</span>
          <strong>{loading ? "—" : pendingFeedback}</strong>
          <p>Reviews awaiting approval</p>
        </article>
      </div>

      <div className="admin-dashboard-lower">
        <section className="admin-welcome-panel">
          <span className="admin-eyebrow">YOUR CONTROL CENTRE</span>

          <h2>Every detail, under your control.</h2>

          <p>
            Your ESTATELY workspace is connected to Supabase.
            Manage listings, respond to customer enquiries and
            moderate feedback from your admin modules.
          </p>

          <div className="admin-dashboard-connection">
            <span className="admin-dashboard-connection-dot" />
            LIVE DATABASE DATA
          </div>

          <div className="admin-panel-decoration">
            <Building2 size={72} strokeWidth={0.8} />
          </div>
        </section>

        <section className="admin-activity-panel">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-eyebrow">LATEST UPDATES</span>
              <h2>Recent Activity</h2>
            </div>
            <Activity size={19} />
          </div>

          {loading ? (
            <div className="admin-dashboard-activity-empty">
              Loading recent activity...
            </div>
          ) : recentActivity.length > 0 ? (
            <div className="admin-dashboard-activity-list">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;

                return (
                  <motion.div
                    className="admin-dashboard-activity-item"
                    key={activity.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <div className={`admin-dashboard-activity-icon is-${activity.type}`}>
                      <Icon size={16} />
                    </div>

                    <div className="admin-dashboard-activity-content">
                      <strong>{activity.title}</strong>
                      <p>{activity.description}</p>
                      <span title={formatDate(activity.date)}>
                        {getRelativeTime(activity.date)}
                      </span>
                    </div>

                    <ArrowUpRight size={15} />
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="admin-dashboard-activity-empty">
              <CheckCircle2 size={23} />
              <strong>No activity yet</strong>
              <p>New properties, enquiries and feedback will appear here.</p>
            </div>
          )}
        </section>
      </div>

      <div className="admin-dashboard-footer">
        <span>
          <Clock3 size={13} />
          {lastUpdated
            ? `Last updated ${formatDate(lastUpdated)}`
            : "Waiting for dashboard data"}
        </span>
        <span>ESTATELY · ADMIN OVERVIEW</span>
      </div>
    </div>
  );
}

export default AdminDashboard;
