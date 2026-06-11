import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">SHIELD</p>
          <h2>Digital resistance begins with noticing the system.</h2>
        </div>
        <div className="footer-links" aria-label="Footer navigation">
          <Link to="/shield">Framework</Link>
          <Link to="/tools">Interactive Tools</Link>
          <Link to="/resources">Resources</Link>
        </div>
      </div>
    </footer>
  );
}
