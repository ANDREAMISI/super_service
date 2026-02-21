import React from "react";
import "./About.css";
import aboutImage from "../../assets/aboutImage.jpg";

function About(){
    return(
        <div className="about">
            <div className="about_picture"><img src={aboutImage} alt="About Us" /></div>
            <div className="about_text">
                <h1>À propos de nous</h1>
                <h2>Création</h2>
                <p>Ets Supers Services est une entreprise individuelle de droit congolais créée le 27 août 2020.</p>
                <p>Elle est enregistrée au Registre de Commerce et du Crédit Mobilier (RCCM) sous le numéro :</p>
                <ul>
                    <li>CD/KGA/RCCM/20-A-00044</li>
                    <li>Numéro d’Impôt : A2042180W</li>
                    <li>Numéro d’Identification Nationale : 15-G4701-N65782Y</li>
                </ul>
                <h2>Objectif</h2>
                <p>L’entreprise a été créée à Kananga dans le but d’améliorer l’accès et la qualité des services de :</p>
                <ul>
                    <li>Communication visuelle</li>
                    <li>Impression et reproduction</li>
                    <li>Décoratio</li>
                    <li>Services généraux</li>
                </ul>
                <p>Suite à une évaluation des besoins locaux, Supers Services s’engage à offrir des solutions adaptées aux réalités du terrain.</p>
                <h2>Vision</h2>
                <p>Notre vision est de toujours satisfaire notre clientèle en proposant :</p>
                <ul>
                    <li>Une large gamme de services de qualité</li>
                    <li>Des prix très compétitifs</li>
                    <li>Des délais de livraison optimisés selon la planification des clients</li>
                </ul>

            </div>
        </div>
    )
}

export default About;