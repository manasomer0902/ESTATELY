
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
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
} from "lucide-react";

import "./AdminEnquiries.css";

function AdminEnquiries() {
  const [enquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredEnquiries = useMemo(() => {
    const query = search.trim().toLowerCase();

    return enquiries.filter((enquiry) => {
      const matchesSearch =
        !query ||
        [
          enquiry.name,
          enquiry.phone,
          enquiry.email,
          enquiry.property,
          enquiry.enquiryType,
        ]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "all" || enquiry.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [enquiries, search, statusFilter]);

  const totalCount = enquiries.length;
  const newCount = enquiries.filter(
    (item) => item.status === "new"
  ).length;
  const contactedCount = enquiries.filter(
    (item) => item.status === "contacted"
  ).length;
  const closedCount = enquiries.filter(
    (item) => item.status === "closed"
  ).length;

  const stats = [
    {
      label: "Total Enquiries",
      value: totalCount,
      icon: MessageSquare,
    },
    {
      label: "New Enquiries",
      value: newCount,
      icon: Inbox,
    },
    {
      label: "Contacted",
      value: contactedCount,
      icon: Clock3,
    },
    {
      label: "Closed",
      value: closedCount,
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

      {/* OVERVIEW CARDS */}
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

            <strong>{value.toString().padStart(2, "0")}</strong>
            <span className="admin-enquiry-stat-note">
              Enquiries recorded
            </span>
          </motion.article>
        ))}
      </div>

      {/* ENQUIRY LIST */}
      <section className="admin-enquiry-panel">
        <div className="admin-enquiry-panel-heading">
          <div>
            <span className="admin-eyebrow">CUSTOMER COMMUNICATION</span>
            <h2>All Enquiries</h2>
            <p>Keep track of customer conversations and requests.</p>
          </div>

          <span className="admin-enquiry-total">
            {filteredEnquiries.length.toString().padStart(2, "0")} RECORDS
          </span>
        </div>

        {/* TOOLBAR */}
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

        {/* TABLE */}
        {filteredEnquiries.length > 0 ? (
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
                        <span>{enquiry.email}</span>
                      </div>
                    </td>

                    <td>{enquiry.enquiryType}</td>

                    <td>
                      <span className="admin-enquiry-property">
                        <Building2 size={14} />
                        {enquiry.property || "General Enquiry"}
                      </span>
                    </td>

                    <td>
                      <div className="admin-enquiry-contact">
                        {enquiry.phone && (
                          <span><Phone size={13} /> {enquiry.phone}</span>
                        )}
                        {enquiry.email && (
                          <span><Mail size={13} /> {enquiry.email}</span>
                        )}
                      </div>
                    </td>

                    <td>{enquiry.date || "—"}</td>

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
                        onClick={() => {
                          // Enquiry detail view will be connected
                          // when backend records are available.
                        }}
                        aria-label={`View enquiry from ${enquiry.name}`}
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
                : "Customer enquiries will appear here once database integration is connected."}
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
          <span>DATABASE CONNECTION PENDING</span>
        </div>
      </section>
    </div>
  );
}

export default AdminEnquiries;
