import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { AiOutlineSun, AiOutlineMoon } from "react-icons/ai";

function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    const initial = saved === "dark";
    setDark(initial);
    document.documentElement.classList.toggle("dark-theme", initial);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark-theme", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="app-header">
      <div className="container">
        <a href="/" className="app-brand">
          <svg className="bi" viewBox="0 0 24 24" role="img" aria-label="App">
            <circle cx="12" cy="12" r="10" fill="#06b6d4" />
          </svg>
          <strong>UrbanSeva</strong>
        </a>

        <nav className="app-nav">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/CitizenDashboard" className="nav-link">
            Dashboard
          </NavLink>
          <NavLink to="/report" className="nav-link">
            Report
          </NavLink>
          <NavLink to="/map" className="nav-link">
            Map
          </NavLink>
        </nav>

        <div className="app-actions">
          <button
            className="btn-ghost"
            onClick={() => (window.location.href = "/CitizenDashboard")}
          >
            My Dashboard
          </button>

          <button className="btn-primary">Sign-up</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
