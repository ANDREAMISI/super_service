import React from "react";
import "./Services.css";

import { FaPrint, FaPaintRoller, FaBroom, FaUtensils, FaTools } from "react-icons/fa";
import { MdCleaningServices } from "react-icons/md";
import { GiMeal } from "react-icons/gi";
import { BiNetworkChart } from "react-icons/bi";

function Services() {
  return (
    <div className="services">

      <h1 className="services_title">Nos Services</h1>

      <div className="services_grid">

        {/* IMPRIMERIE */}
        <div className="service_card">
          <div className="service_icon">
            <FaPrint />
          </div>
          <h2>Imprimerie, Sérigraphie & Photographie</h2>
          <ul>
            <li>Impression sur supports variés</li>
            <li>Photocopie noir & couleur</li>
            <li>Photos passeport professionnelles</li>
            <li>Impression grand format</li>
            <li>Conception graphique</li>
            <li>Reliure & plastification</li>
          </ul>
        </div>

        {/* PEINTURE */}
        <div className="service_card">
          <div className="service_icon">
            <FaPaintRoller />
          </div>
          <h2>Peinture & Décoration</h2>
          <ul>
            <li>Travaux de peinture bâtiment</li>
            <li>Panneaux publicitaires</li>
            <li>Décoration intérieure & extérieure</li>
            <li>Fabrication locale de peinture</li>
          </ul>
        </div>

        {/* NETTOYAGE */}
        <div className="service_card">
          <div className="service_icon">
            <FaBroom />
          </div>
          <h2>Nettoyage & Entretien</h2>
          <ul>
            <li>Entretien bureaux & habitations</li>
            <li>Dératisation & désinsectisation</li>
            <li>Petites réparations</li>
            <li>Jardinage & nettoyage véhicules</li>
          </ul>
        </div>

        {/* TRAITEUR */}
        <div className="service_card">
          <div className="service_icon">
            <FaUtensils />
          </div>
          <h2>Service Traiteur</h2>
          <ul>
            <li>Petit-déjeuner & collations</li>
            <li>Dîners professionnels</li>
            <li>Organisation de célébrations</li>
            <li>Boissons & jus bio</li>
          </ul>
        </div>

        {/* AUTRES */}
        <div className="service_card">
          <div className="service_icon">
            <BiNetworkChart />
          </div>
          <h2>Autres Supers Services</h2>
          <ul>
            <li>Organisation cérémonies</li>
            <li>Traduction & interprétation</li>
            <li>Transport & manutention</li>
            <li>Maintenance informatique & réseau</li>
          </ul>
        </div>

      </div>

    </div>
  );
}

export default Services;
