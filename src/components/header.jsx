import React from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();

  const navLinks = [
    { path: "/orders", label: "Orders" },
    { path: "/filter", label: "Filter" },
    { path: "/stats", label: "Stats" },
  ];

  return (
    <header className="app-header">
      <div className="header-inner">
        <Link to="/orders" className="logo">
          
          <span className="logo-text">Food Delivery</span>
        </Link>

        <nav className="nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
