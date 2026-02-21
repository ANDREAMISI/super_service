import React from "react";
import "./Footer.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaFacebookF,
  FaLinkedinIn
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer_container">

        {/* COLONNE 1 - ENTREPRISE */}
        <div className="footer_col">
          <h2 className="footer_logo">Ets Supers Services</h2>
          <p>
            Entreprise congolaise enregistrée en République Démocratique du Congo,
            spécialisée dans l’imprimerie, la communication visuelle,
            la décoration, le nettoyage professionnel et les services généraux.
          </p>

          <div className="footer_legal">
            <p><strong>RCCM :</strong> CD/KGA/RCCM/20-A-00044</p>
            <p><strong>ID NAT :</strong> 15-G4701-N65782Y</p>
            <p><strong>N° Impôt :</strong> A2042180W</p>
          </div>
        </div>

        {/* COLONNE 2 - LIENS RAPIDES */}
        <div className="footer_col">
          <h3>Liens Rapides</h3>
          <ul>
            <li><a href="#">Accueil</a></li>
            <li><a href="#">À propos</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Clients</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* COLONNE 3 - CONTACT */}
        <div className="footer_col">
          <h3>Contact</h3>

          <p><FaMapMarkerAlt /> Kananga – RDC</p>
          <p><FaPhoneAlt /> +243 991 888 245</p>
          <p><FaEnvelope /> contact.supersservices@gmail.com</p>

          <a
            href="https://wa.me/243991888245"
            target="_blank"
            rel="noopener noreferrer"
            className="footer_whatsapp"
          >
            <FaWhatsapp /> WhatsApp Direct
          </a>
        </div>

        {/* COLONNE 4 - RÉSEAUX */}
        <div className="footer_col">
          <h3>Suivez-nous</h3>
          <p>Restez connectés avec nous sur nos plateformes sociales.</p>

          <div className="social_icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a
              href="https://wa.me/243991888245"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

      </div>

      {/* BAS DU FOOTER */}
      <div className="footer_bottom">
        <p>
          © 2026 Ets Supers Services – Tous droits réservés
        </p>
      </div>

    </footer>
  );
}

export default Footer;
