import React from "react";
import "./Clients.css";

import { FaBuilding, FaUniversity, FaHandsHelping } from "react-icons/fa";
import { MdPublic } from "react-icons/md";
import { GiTeacher } from "react-icons/gi";

function Clients() {
  return (
    <div className="clients">

      <h1 className="clients_title"> Principaux Clients</h1>

      <p className="clients_intro">
        Depuis sa création, <strong>Ets Supers Services</strong> a su gagner la confiance
        d’organisations nationales et internationales grâce à son professionnalisme,
        sa rigueur et le respect strict des délais.
      </p>

      <div className="clients_grid">

        <div className="client_card">
          <MdPublic className="client_icon" />
          <h2>Agences des Nations Unies</h2>
          <p>
            Nous collaborons avec plusieurs agences onusiennes telles que
            le <strong>PNUD</strong>, le <strong>UNFPA</strong> et le <strong>UNHCR</strong>,
            en offrant des services adaptés aux standards internationaux.
          </p>
        </div>

        <div className="client_card">
          <FaHandsHelping className="client_icon" />
          <h2>ONG Internationales</h2>
          <p>
            Nos partenaires incluent des ONG de renommée mondiale comme
            <strong> Catholic Relief Services</strong>, <strong>COOPI</strong> et
            <strong> Cordaid</strong>, pour lesquelles nous fournissons
            des solutions fiables et efficaces.
          </p>
        </div>

        <div className="client_card">
          <FaBuilding className="client_icon" />
          <h2>Entreprises & Institutions</h2>
          <p>
            Nous accompagnons également des entreprises privées,
            des institutions gouvernementales ainsi que des
            administrations publiques dans leurs différents projets.
          </p>
        </div>

        <div className="client_card">
          <FaUniversity className="client_icon" />
          <h2>Écoles & Associations</h2>
          <p>
            Notre expertise s’étend aux écoles, églises, associations
            locales et particuliers, en proposant des services accessibles
            et de haute qualité.
          </p>
        </div>

      </div>

      <div className="clients_conclusion">
        <p>
          Notre engagement est de bâtir des partenariats durables basés
          sur la confiance, la qualité et l’excellence opérationnelle.
        </p>
      </div>

    </div>
  );
}

export default Clients;
