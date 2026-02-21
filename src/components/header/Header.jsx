import React, { useState } from "react";
import logo from "../../assets/logo.png";
import "./header.css";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="header_container">
      <header className="header">
        <div className="logo">
          <img src={logo} alt="Logo" />
        </div>

        {/* Menu */}
        <nav className={`nav ${menuOpen ? "active" : ""}`}>
          <ul>
            <li><a href="#">Accueil</a></li>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Clients</a></li>
            <li><a href="#">Contacts</a></li>
          </ul>
        </nav>

        {/* Hamburger Icon */}
        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </header>

      {/* Section Home */}
      <div className="home">
        <div className="home_text">
          <h1>Innovation et Précision au cœur</h1>
          <h2><span>De notre </span>impression</h2><br />
          <p>
            Ets Supers Services est une entreprise congolaise dynamique basée à Kananga, spécialisée
dans la communication visuelle, l’imprimerie, la décoration, le nettoyage professionnel et les
services généraux.

          </p>
        </div>
      </div>
    </div>
  );
}

export default Header;
