
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import "./Custom404.css";

function Custom404() {
  const navigate = useNavigate();

  return (
    <main className="not-found-page">
      <div className="not-found-decoration">ESTATELY</div>

      <motion.section
        className="not-found-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <span className="page-eyebrow">THE ADDRESS DOESN'T EXIST</span>

        <h1>4<span>0</span>4</h1>

        <h2>Looks like you've taken a wrong turn.</h2>

        <p>
          The page you're looking for may have moved, been removed
          or never existed. Let's help you find your way back.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="page-primary-button">
            <Home size={17} /> Back to Home
          </Link>

          <button
            type="button"
            className="not-found-back-button"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={17} /> Go Back
          </button>
        </div>

        <Link to="/properties" className="not-found-properties-link">
          Explore Properties <ArrowUpRight size={16} />
        </Link>
      </motion.section>
    </main>
  );
}

export default Custom404;
