import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {

  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (

    <nav className="navbar">

      {/* LEFT SECTION → LOGOS + TITLE */}
      <div className="navbar-left">

        {/* LOGO 1 */}
        <img
          src="/mrips_logo.png"
          alt="MRIPS Logo"
          className="nav-logo"
        />

        {/* LOGO 2 */}
        <img
          src="/mrv_logo.png"
          alt="BioSim Logo"
          className="nav-logo"
        />

        {/* TITLE */}
        <Link to="/" className="logo">
          MRIPS<span>_BioSim AI</span>
        </Link>

      </div>


      {/* HAMBURGER MENU */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>


      {/* NAVIGATION LINKS */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <Link
          to="/"
          className={isActive("/") ? "nav-link active" : "nav-link"}
          onClick={() => setMenuOpen(false)}
        >
          Home
        </Link>

       

        <Link
          to="/lab"
          className={isActive("/lab") ? "nav-link active" : "nav-link"}
          onClick={() => setMenuOpen(false)}
        >
          Virtual Lab
        </Link>

        <Link
          to="/anatomy"
          onClick={() => setMenuOpen(false)}
        >
          <button className="nav-btn">
            Launch Simulator
          </button>
        </Link>

      </div>

    </nav>

  );
}