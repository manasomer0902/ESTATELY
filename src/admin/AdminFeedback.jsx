
import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Star,
  Search,
  MessageSquare,
  Clock3,
  CheckCircle2,
  XCircle,
  Inbox,
  SlidersHorizontal,
  Trash2,
  Check,
  RefreshCw,
  AlertTriangle,
  X,
} from "lucide-react";

import {
  getAllFeedback,
  updateFeedbackStatus,
  deleteFeedback,
  subscribeToFeedback,
} from "../services/feedbackService";

import "./AdminFeedback.css";

function AdminFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionId, setActionId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadFeedback = useCallback(async (showLoading = true) => {
    if (showLoading) setLoading(true);
    setError("");

    try {
      const data = await getAllFeedback();
      setFeedback(data);
    } catch (err) {
      console.error("Feedback loading failed:", err);
      setError("Unable to load customer feedback. Please refresh and try again.");
    } finally {
      if (showLoading) setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeedback();

    const unsubscribe = subscribeToFeedback(() => {
      loadFeedback(false);
    });

    return unsubscribe;
  }, [loadFeedback]);

  const handleStatusChange = async (id, status) => {
    setActionId(id);
    setError("");

    try {
      await updateFeedbackStatus(id, status);
      await loadFeedback();
    } catch (err) {
      console.error("Feedback status update failed:", err);
      setError("Unable to update feedback status. Please try again.");
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;

    const id = deleteTarget.id;

    setActionId(id);
    setError("");

    try {
      await deleteFeedback(id);
      setFeedback((current) => current.filter((item) => item.id !== id));
      setDeleteTarget(null);
    } catch (err) {
      console.error("Feedback deletion failed:", err);
      setError("Unable to delete feedback. Please try again.");
    } finally {
      setActionId(null);
    }
  };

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

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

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

          <button
            type="button"
            className="admin-feedback-refresh"
            onClick={loadFeedback}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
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
              className={statusFilter === filter.value ? "active" : ""}
              onClick={() => setStatusFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {error && (
          <p className="admin-feedback-error" role="alert">
            {error}
          </p>
        )}

        {loading ? (
          <div className="admin-feedback-empty">
            <span className="admin-eyebrow">PLEASE WAIT</span>
            <h3>Loading customer feedback...</h3>
          </div>
        ) : filteredFeedback.length > 0 ? (
          <div className="admin-feedback-list">
            {filteredFeedback.map((item) => (
              <article className="admin-feedback-card" key={item.id}>
                <div className="admin-feedback-card-top">
                  <div>
                    <h3>{item.name}</h3>

                    {item.location?.trim() && (
                      <span>{item.location}</span>
                    )}

                    <small className="admin-feedback-date">
                      Submitted {formatDate(item.created_at)}
                    </small>
                  </div>

                  <span className={`admin-feedback-status is-${item.status}`}>
                    {item.status}
                  </span>
                </div>

                <div
                  className="admin-feedback-rating"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill={star <= item.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>

                <p>{item.review}</p>

                <div className="admin-feedback-actions">
                  {item.status !== "approved" && (
                    <button
                      type="button"
                      className="admin-feedback-action approve"
                      disabled={actionId === item.id}
                      onClick={() => handleStatusChange(item.id, "approved")}
                    >
                      <Check size={14} />
                      {actionId === item.id ? "Updating..." : "Approve"}
                    </button>
                  )}

                  {item.status !== "rejected" && (
                    <button
                      type="button"
                      className="admin-feedback-action reject"
                      disabled={actionId === item.id}
                      onClick={() => handleStatusChange(item.id, "rejected")}
                    >
                      <XCircle size={14} />
                      Reject
                    </button>
                  )}

                  <button
                    type="button"
                    className="admin-feedback-action delete"
                    disabled={actionId === item.id}
                    onClick={() => setDeleteTarget(item)}
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <motion.div
            className="admin-feedback-empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="admin-feedback-empty-icon">
              <Inbox size={29} strokeWidth={1.3} />
            </div>

            <span className="admin-eyebrow">FEEDBACK INBOX</span>

            <h3>
              {search || statusFilter !== "all"
                ? "No matching feedback"
                : "No customer feedback yet."}
            </h3>

            <p>
              {search || statusFilter !== "all"
                ? "Try changing your search or selected status."
                : "New customer feedback submissions will appear here."}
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
          <span>LIVE DATABASE</span>
        </div>
      </section>

      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            className="feedback-delete-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget && !actionId) {
                setDeleteTarget(null);
              }
            }}
          >
            <motion.div
              className="feedback-delete-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="feedback-delete-title"
              initial={{ opacity: 0, y: 22, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
            >
              <button
                type="button"
                className="feedback-delete-close"
                aria-label="Close confirmation"
                disabled={Boolean(actionId)}
                onClick={() => setDeleteTarget(null)}
              >
                <X size={18} />
              </button>

              <div className="feedback-delete-icon">
                <AlertTriangle size={25} strokeWidth={1.5} />
              </div>

              <span className="admin-eyebrow">CONFIRM DELETION</span>

              <h2 id="feedback-delete-title">
                Delete this feedback?
              </h2>

              <p>
                You're about to permanently delete the feedback submitted
                by <strong>{deleteTarget.name}</strong>. This action cannot
                be undone.
              </p>

              <div className="feedback-delete-preview">
                <div className="feedback-delete-preview-stars">
                  {Array.from(
                    { length: Number(deleteTarget.rating) || 0 },
                    (_, index) => (
                      <Star key={index} size={13} fill="currentColor" />
                    )
                  )}
                </div>
                <span>{deleteTarget.review}</span>
              </div>

              <div className="feedback-delete-buttons">
                <button
                  type="button"
                  className="feedback-delete-cancel"
                  disabled={Boolean(actionId)}
                  onClick={() => setDeleteTarget(null)}
                >
                  Cancel
                </button>

                <button
                  type="button"
                  className="feedback-delete-confirm"
                  disabled={Boolean(actionId)}
                  onClick={handleDelete}
                >
                  <Trash2 size={15} />
                  {actionId === deleteTarget.id
                    ? "Deleting..."
                    : "Delete Feedback"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminFeedback;
