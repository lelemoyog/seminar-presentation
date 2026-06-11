import { NavLink } from "react-router-dom";

const links = [
  ["Home", "/"],
  ["Algorithms", "/algorithms"],
  ["Influence", "/influence"],
  ["Theories", "/theories"],
  ["Case Study", "/case-study"],
  ["SHIELD", "/shield"],
  ["Tools", "/tools"],
  ["Toolkit", "/toolkit"],
  ["Resources", "/resources"],
  ["About", "/about"],
];

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Primary navigation">
        <NavLink to="/" className="brand" aria-label="SHIELD home">
          <span className="brand-mark">S</span>
          <span>
            <strong>SHIELD</strong>
            <small>Digital Resistance</small>
          </span>
        </NavLink>
        <div className="nav-links">
          {links.map(([label, path]) => (
            <NavLink key={label} to={path} className={({ isActive }) => (isActive ? "active" : "")}>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
