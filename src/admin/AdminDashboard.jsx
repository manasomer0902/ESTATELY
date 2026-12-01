
import { motion } from "framer-motion";
import {
  Building2,
  MessageSquare,
  Star,
  ArrowUpRight,
  Clock3,
  Sparkles,
} from "lucide-react";
import "./AdminDashboard.css";

const overviewCards = [
  {
    label: "Total Properties",
    value: "—",
    note: "Connected after backend integration",
    icon: Building2,
  },
  {
    label: "Customer Enquiries",
    value: "—",
    note: "Connected after backend integration",
    icon: MessageSquare,
  },
  {
    label: "Customer Feedback",
    value: "—",
    note: "Connected after backend integration",
    icon: Star,
  },
];

function AdminDashboard() {
  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-heading">
        <div>
          <span className="admin-eyebrow">OVERVIEW</span>
          <h1>Welcome to your workspace.</h1>
          <p>Manage your real estate operations from one place.</p>
        </div>

        <div className="admin-date-label">
          <Sparkles size={15} />
          ESTATELY ADMIN
        </div>
      </div>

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

            <strong>{value}</strong>
            <p>{note}</p>
          </motion.article>
        ))}
      </div>

      <div className="admin-dashboard-lower">
        <section className="admin-welcome-panel">
          <span className="admin-eyebrow">YOUR CONTROL CENTRE</span>
          <h2>Every detail, under your control.</h2>
          <p>
            Your admin workspace is being prepared. Property management,
            customer enquiries and feedback moderation will be available
            here as each module is completed.
          </p>

          <div className="admin-panel-decoration">
            <Building2 size={72} strokeWidth={0.8} />
          </div>
        </section>

        <section className="admin-activity-panel">
          <div className="admin-panel-heading">
            <div>
              <span className="admin-eyebrow">WORKSPACE STATUS</span>
              <h2>What's next</h2>
            </div>
            <Clock3 size={19} />
          </div>

          <div className="admin-activity-item">
            <span className="admin-activity-number">01</span>
            <div>
              <strong>Property management</strong>
              <p>Add, edit and manage listings</p>
            </div>
            <ArrowUpRight size={16} />
          </div>

          <div className="admin-activity-item">
            <span className="admin-activity-number">02</span>
            <div>
              <strong>Enquiry management</strong>
              <p>Review customer enquiries</p>
            </div>
            <ArrowUpRight size={16} />
          </div>

          <div className="admin-activity-item">
            <span className="admin-activity-number">03</span>
            <div>
              <strong>Feedback moderation</strong>
              <p>Approve or reject customer reviews</p>
            </div>
            <ArrowUpRight size={16} />
          </div>
        </section>
      </div>
    </div>
  );
}

export default AdminDashboard;
