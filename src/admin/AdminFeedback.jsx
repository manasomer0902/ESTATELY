
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  Search,
  MessageSquare,
  Clock3,
  CheckCircle2,
  XCircle,
  Inbox,
  SlidersHorizontal,
} from "lucide-react";

import "./AdminFeedback.css";

function AdminFeedback() {
  // Real feedback records will load from Supabase in Phase 16.
  const [feedback] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredFeedback = useMemo(() => {
    const query = search.trim().toLowerCase();

    return feedback.filter((item) => {
      const matchesSearch =
        !query ||
        [item.name, item.location, item.review]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [feedback, search, statusFilter]);

  const stats = [
    {
      label: "Total Feedback",
      value: feedback.length,
      icon: MessageSquare,
    },
    {
      label: "Pending Review",
      value: feedback.filter((item) => item.status === "pending").length,
      icon: Clock3,
    },
    {
      label: "Approved",
      value: feedback.filter((item) => item.status === "approved").length,
      icon: CheckCircle2,
    },
    {
      label: "Rejected",
      value: feedback.filter((item) => item.status === "rejected").length,
      icon: XCircle,
    },
  ];

  const filters = [
    { label: "All", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Approved", value: "approved" },
    { label: "Rejected", value: "rejected" },
  ];

  return (
    <div className="admin-feedback">
      <div className="admin-feedback-heading">
        <div>
          <span className="admin-eyebrow">CUSTOMER RELATIONSHIPS</span>
          <h1>Customer Feedback</h1>
          <p>
            Review customer experiences before they appear on the website.
          </p>
        </div>

        <div className="admin-feedback-heading-mark">
          <Star size={17} />
          FEEDBACK CENTRE
        </div>
      </div>

      <div className="admin-feedback-stats">
        {stats.map(({ label, value, icon: Icon }, index) => (
          <motion.article
            className="admin-feedback-stat-card"
            key={label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.07 }}
          >
            <div className="admin-feedback-stat-top">
              <span>{label}</span>
              <div className="admin-feedback-stat-icon">
                <Icon size={18} strokeWidth={1.6} />
              </div>
            </div>

            <strong>{String(value).padStart(2, "0")}</strong>
            <span className="admin-feedback-stat-note">
              Feedback records
            </span>
          </motion.article>
        ))}
      </div>

      <section className="admin-feedback-panel">
        <div className="admin-feedback-panel-heading">
          <div>
            <span className="admin-eyebrow">MODERATION WORKSPACE</span>
            <h2>All Customer Reviews</h2>
            <p>
              Only approved feedback should be displayed publicly.
            </p>
          </div>

          <span className="admin-feedback-total">
            {String(filteredFeedback.length).padStart(2, "0")} RECORDS
          </span>
        </div>

        <div className="admin-feedback-toolbar">
          <div className="admin-feedback-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search name, location or feedback..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search customer feedback"
            />
          </div>

          <div className="admin-feedback-filter">
            <SlidersHorizontal size={16} />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter feedback by status"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="admin-feedback-tabs">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter.value}
              className={
                statusFilter === filter.value ? "active" : ""
              }
              onClick={() => setStatusFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {filteredFeedback.length > 0 ? (
          <div className="admin-feedback-list">
            {filteredFeedback.map((item) => (
              <article className="admin-feedback-card" key={item.id}>
                <div className="admin-feedback-card-top">
                  <div>
                    <h3>{item.name}</h3>
                    {item.location?.trim() && (
                      <span>{item.location}</span>
                    )}
                  </div>

                  <span className={`admin-feedback-status is-${item.status}`}>
                    {item.status}
                  </span>
                </div>

                <div className="admin-feedback-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill={star <= item.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>

                <p>{item.review}</p>
              </article>
            ))}
          </div>
        ) : (
          <motion.div
            className="admin-feedback-empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="admin-feedback-empty-icon">
              <Inbox size={29} strokeWidth={1.3} />
            </div>

            <span className="admin-eyebrow">FEEDBACK INBOX</span>

            <h3>
              {search || statusFilter !== "all"
                ? "No matching feedback"
                : "Your feedback inbox is ready."}
            </h3>

            <p>
              {search || statusFilter !== "all"
                ? "Try changing your search or selected status."
                : "Customer feedback will appear here after the database is connected and submissions are enabled."}
            </p>

            {(search || statusFilter !== "all") && (
              <button
                type="button"
                className="admin-feedback-reset"
                onClick={() => {
                  setSearch("");
                  setStatusFilter("all");
                }}
              >
                Clear Filters
              </button>
            )}
          </motion.div>
        )}

        <div className="admin-feedback-footer">
          <span>ESTATELY FEEDBACK MODERATION</span>
          <span>DATABASE CONNECTION PENDING</span>
        </div>
      </section>
    </div>
  );
}

export default AdminFeedback;
