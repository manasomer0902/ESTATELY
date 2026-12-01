
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

function PlaceholderPage({ title, description }) {
  return (
    <main className="section">
      <div className="container">
        <span className="search-eyebrow">ESTATELY</span>

        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(38px, 6vw, 64px)",
            color: "var(--color-white)",
            fontWeight: 400,
            marginTop: "20px",
          }}
        >
          {title}
        </h1>

        <p
          style={{
            maxWidth: "550px",
            color: "var(--color-stone)",
            lineHeight: 1.8,
            marginTop: "16px",
          }}
        >
          {description}
        </p>

        <Link
          to="/"
          className="btn btn-secondary"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            marginTop: "30px",
          }}
        >
          <ArrowLeft size={17} />
          Back to Homepage
        </Link>

        <div style={{ marginTop: "35px" }}>
          <Link
            to="/properties"
            style={{
              color: "var(--color-champagne)",
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            Explore Properties <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}

export default PlaceholderPage;
