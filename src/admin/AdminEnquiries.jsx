
import { useCallback, useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MessageSquare,
  Clock3,
  CheckCircle2,
  Inbox,
  SlidersHorizontal,
  ArrowUpRight,
  Phone,
  Mail,
  Building2,
  RefreshCw,
  X,
  CalendarDays,
  Trash2,
} from "lucide-react";

import {
  getEnquiries,
  updateEnquiryStatus,
  deleteEnquiry,
  subscribeToEnquiries,
} from "../services/enquiryService";

import "./AdminEnquiries.css";

function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [actionId, setActionId] = useState(null);

  const loadEnquiries = useCallback(async () => {
    try {
      const data = await getEnquiries();
      setEnquiries(data);
      setError("");
    } catch (err) {
      console.error("Enquiries loading failed:", err);
      setError(
        "Unable to load enquiries. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      void loadEnquiries();
    });

    const unsubscribe = subscribeToEnquiries(() => {
      loadEnquiries();
    });

    return unsubscribe;
  }, [loadEnquiries]);

  const handleStatusChange = async (id, status) => {
    setActionId(id);
    setError("");

    try {
      const updated = await updateEnquiryStatus(id, status);

      setEnquiries((current) =>
        current.map((item) => (item.id === id ? updated : item))
      );

      setSelectedEnquiry((current) =>
        current?.id === id ? updated : current
      );
    } catch (err) {
      console.error("Enquiry status update failed:", err);
      setError("Unable to update enquiry status. Please try again.");
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (enquiry) => {
    const confirmed = window.confirm(
      `Permanently delete the enquiry from ${enquiry.name}?`
    );

    if (!confirmed) return;

    setActionId(enquiry.id);
    setError("");

    try {
      await deleteEnquiry(enquiry.id);
      setEnquiries((current) =>
        current.filter((item) => item.id !== enquiry.id)
      );

      setSelectedEnquiry((current) =>
        current?.id === enquiry.id ? null : current
      );
    } catch (err) {
      console.error("Enquiry deletion failed:", err);
      setError("Unable to delete enquiry. Please try again.");
    } finally {
      setActionId(null);
    }
  };

  const filteredEnquiries = useMemo(() => {
    const query = search.trim().toLowerCase();

    return enquiries.filter((enquiry) => {
      const searchableValues = [
        enquiry.name,
        enquiry.phone,
        enquiry.email,
        enquiry.property,
        enquiry.property_type,
        enquiry.enquiry_type,
        enquiry.message,
      ];

      const matchesSearch =
        !query ||
        searchableValues
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "all" || enquiry.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, search, statusFilter]);

  const stats = [
    {
      label: "Total Enquiries",
      value: enquiries.length,
      icon: MessageSquare,
    },
    {
      label: "New Enquiries",
      value: enquiries.filter((item) => item.status === "new").length,
      icon: Inbox,
    },
    {
      label: "Contacted",
      value: enquiries.filter((item) => item.status === "contacted").length,
      icon: Clock3,
    },
    {
      label: "Closed",
      value: enquiries.filter((item) => item.status === "closed").length,
      icon: CheckCircle2,
    },
  ];

  const formatStatus = (status) => {
    const labels = {
      new: "New",
      contacted: "Contacted",
      closed: "Closed",
    };

    return labels[status] || "Unknown";
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="admin-enquiries">
      <div className="admin-enquiries-heading">
        <div>
          <span className="admin-eyebrow">CUSTOMER MANAGEMENT</span>
          <h1>Customer Enquiries</h1>
          <p>
            Review customer interest and manage property enquiries.
          </p>
        </div>

        <div className="admin-enquiries-heading-mark">
          <MessageSquare size={17} />
          ENQUIRY CENTRE
        </div>
      </div>

      <div className="admin-enquiry-stats">
        {stats.map(({ label, value, icon: Icon }, index) => (
          <motion.article
            className="admin-enquiry-stat-card"
            key={label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.07 }}
          >
            <div className="admin-enquiry-stat-top">
              <span>{label}</span>
              <div className="admin-enquiry-stat-icon">
                <Icon size={18} strokeWidth={1.6} />
              </div>
            </div>

            <strong>{String(value).padStart(2, "0")}</strong>
            <span className="admin-enquiry-stat-note">
              Enquiries recorded
            </span>
          </motion.article>
        ))}
      </div>

      <section className="admin-enquiry-panel">
        <div className="admin-enquiry-panel-heading">
          <div>
            <span className="admin-eyebrow">CUSTOMER COMMUNICATION</span>
            <h2>All Enquiries</h2>
            <p>Keep track of customer conversations and requests.</p>
          </div>

          <button
            type="button"
            className="admin-enquiry-refresh"
            onClick={loadEnquiries}
            disabled={loading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        <div className="admin-enquiry-toolbar">
          <div className="admin-enquiry-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search name, phone, email or property..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search enquiries"
            />
          </div>

          <div className="admin-enquiry-filter">
            <SlidersHorizontal size={16} />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter enquiries by status"
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        {error && (
          <p className="admin-enquiry-error" role="alert">
            {error}
          </p>
        )}

        {loading ? (
          <div className="admin-enquiry-empty">
            <span className="admin-eyebrow">PLEASE WAIT</span>
            <h3>Loading customer enquiries...</h3>
          </div>
        ) : filteredEnquiries.length > 0 ? (
          <div className="admin-enquiry-table-wrap">
            <table className="admin-enquiry-table">
              <thead>
                <tr>
                  <th>CUSTOMER</th>
                  <th>ENQUIRY TYPE</th>
                  <th>PROPERTY</th>
                  <th>CONTACT</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>

              <tbody>
                {filteredEnquiries.map((enquiry, index) => (
                  <motion.tr
                    key={enquiry.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04 }}
                  >
                    <td>
                      <div className="admin-enquiry-customer">
                        <strong>{enquiry.name}</strong>
                        <span>{enquiry.email || "No email provided"}</span>
                      </div>
                    </td>

                    <td>{enquiry.enquiry_type || "General Enquiry"}</td>

                    <td>
                      <span className="admin-enquiry-property">
                        <Building2 size={14} />
                        {enquiry.property || enquiry.property_type || "General Enquiry"}
                      </span>
                    </td>

                    <td>
                      <div className="admin-enquiry-contact">
                        {enquiry.phone && (
                          <span>
                            <Phone size={13} />
                            {enquiry.phone}
                          </span>
                        )}
                        {enquiry.email && (
                          <span>
                            <Mail size={13} />
                            {enquiry.email}
                          </span>
                        )}
                      </div>
                    </td>

                    <td>{formatDate(enquiry.created_at)}</td>

                    <td>
                      <span
                        className={`admin-enquiry-status is-${enquiry.status}`}
                      >
                        <span />
                        {formatStatus(enquiry.status)}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="admin-enquiry-view-button"
                        onClick={() => setSelectedEnquiry(enquiry)}
                      >
                        View <ArrowUpRight size={14} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <motion.div
            className="admin-enquiry-empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="admin-enquiry-empty-icon">
              <Inbox size={29} strokeWidth={1.3} />
            </div>

            <span className="admin-eyebrow">YOUR ENQUIRY INBOX</span>

            <h3>
              {search || statusFilter !== "all"
                ? "No matching enquiries"
                : "Your inbox is ready."}
            </h3>

            <p>
              {search || statusFilter !== "all"
                ? "Try changing your search or status filter."
                : "New customer enquiries will appear here automatically."}
            </p>

            {(search || statusFilter !== "all") && (
              <button
                type="button"
                className="admin-enquiry-reset-button"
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

        <div className="admin-enquiry-footer">
          <span>ESTATELY CUSTOMER MANAGEMENT</span>
          <span>LIVE DATABASE</span>
        </div>
      </section>

      <AnimatePresence>
        {selectedEnquiry && (
          <motion.div
            className="enquiry-detail-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                setSelectedEnquiry(null);
              }
            }}
          >
            <motion.div
              className="enquiry-detail-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="enquiry-detail-title"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
            >
              <button
                type="button"
                className="enquiry-detail-close"
                aria-label="Close enquiry details"
                onClick={() => setSelectedEnquiry(null)}
              >
                <X size={18} />
              </button>

              <span className="admin-eyebrow">CUSTOMER ENQUIRY</span>
              <h2 id="enquiry-detail-title">{selectedEnquiry.name}</h2>

              <div className="enquiry-detail-meta">
                <span>
                  <CalendarDays size={14} />
                  {formatDate(selectedEnquiry.created_at)}
                </span>
                <span
                  className={`admin-enquiry-status is-${selectedEnquiry.status}`}
                >
                  <span />
                  {formatStatus(selectedEnquiry.status)}
                </span>
              </div>

              <div className="enquiry-detail-grid">
                <div>
                  <span><Phone size={14} /> PHONE</span>
                  <a href={`tel:${selectedEnquiry.phone}`}>
                    {selectedEnquiry.phone}
                  </a>
                </div>

                <div>
                  <span><Mail size={14} /> EMAIL</span>
                  {selectedEnquiry.email ? (
                    <a href={`mailto:${selectedEnquiry.email}`}>
                      {selectedEnquiry.email}
                    </a>
                  ) : (
                    <p>Not provided</p>
                  )}
                </div>

                <div>
                  <span><Building2 size={14} /> INTERESTED IN</span>
                  <p>
                    {selectedEnquiry.property_type ||
                      selectedEnquiry.property ||
                      "Not specified"}
                  </p>
                </div>

                <div>
                  <span><MessageSquare size={14} /> ENQUIRY TYPE</span>
                  <p>{selectedEnquiry.enquiry_type || "General Enquiry"}</p>
                </div>
              </div>

              <div className="enquiry-detail-message">
                <span>MESSAGE</span>
                <p>{selectedEnquiry.message || "No message provided."}</p>
              </div>

              <div className="enquiry-detail-actions">
                {selectedEnquiry.status !== "contacted" && (
                  <button
                    type="button"
                    disabled={actionId === selectedEnquiry.id}
                    onClick={() =>
                      handleStatusChange(selectedEnquiry.id, "contacted")
                    }
                  >
                    {actionId === selectedEnquiry.id
                      ? "Updating..."
                      : "Mark Contacted"}
                  </button>
                )}

                {selectedEnquiry.status !== "closed" && (
                  <button
                    type="button"
                    disabled={actionId === selectedEnquiry.id}
                    onClick={() =>
                      handleStatusChange(selectedEnquiry.id, "closed")
                    }
                  >
                    Mark Closed
                  </button>
                )}

                <button
                  type="button"
                  className="danger"
                  disabled={actionId === selectedEnquiry.id}
                  onClick={() => handleDelete(selectedEnquiry)}
                >
                  <Trash2 size={14} />
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminEnquiries;
