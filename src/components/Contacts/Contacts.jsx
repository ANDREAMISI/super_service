import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contacts.css";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope, FaWhatsapp } from "react-icons/fa";

function Contact() {
  const form = useRef();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_o84bxkl",  
        "template_6zozmol",  
        form.current,
        "jwniokVu077ioURjn" 
      )
      .then(
        () => {
          setSubmitted(true);
          setLoading(false);
          form.current.reset();
        },
        () => {
          alert("❌ Erreur lors de l'envoi. Réessayez !");
          setLoading(false);
        }
      );
  };

  return (
    <div className="contact">
      <h1 className="contact_title">Contactez-nous</h1>

      <div className="contact_container">

        {/* INFOS */}
        <div className="contact_info">
          <div className="info_item">
            <FaMapMarkerAlt className="contact_icon" />
            <div>
              <h3>Adresse</h3>
              <p>N°58, Avenue des Cadets</p>
              <p>Quartier Kamayi</p>
              <p>Kananga – RDC</p>
            </div>
          </div>

          <div className="info_item">
            <FaPhoneAlt className="contact_icon" />
            <div>
              <h3>Téléphone</h3>
              <p>+243 991 888 245</p>
              <p>+243 832 753 531</p>
            </div>
          </div>

          <div className="info_item">
            <FaEnvelope className="contact_icon" />
            <div>
              <h3>Email</h3>
              <p>contact.supersservices@gmail.com</p>
            </div>
          </div>

          <p className="contact_note">
            Nous sommes disponibles pour vos demandes de devis, partenariats et collaborations professionnelles.
          </p>
        </div>

        {/* FORMULAIRE */}
        <div className="contact_form">
          <form ref={form} onSubmit={handleSubmit}>
            <input
              type="text"
              name="user_name"
              placeholder="Votre nom"
              required
            />

            <input
              type="email"
              name="user_email"
              placeholder="Votre email"
              required
            />

            <input
              type="text"
              name="user_phone"
              placeholder="Votre téléphone"
            />

            <textarea
              name="message"
              placeholder="Votre message"
              rows="5"
              required
            ></textarea>

            <button type="submit" disabled={loading}>
              {loading ? "Envoi..." : "Envoyer le message"}
            </button>

            {submitted && (
              <p className="success_message">
                ✅ Message envoyé avec succès !
              </p>
            )}
          </form>

          {/* WhatsApp sous formulaire */}
          <a
            href="https://wa.me/243991888245?text=Bonjour%20Ets%20Supers%20Services,%20je%20souhaite%20obtenir%20un%20devis."
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp_button"
          >
            <FaWhatsapp className="whatsapp_icon" />
            Contacter sur WhatsApp
          </a>
        </div>

      </div>

      {/* WhatsApp flottant */}
      <a
        href="https://wa.me/243991888245?text=Bonjour%20Ets%20Supers%20Services,%20je%20souhaite%20obtenir%20un%20devis."
        className="whatsapp_float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}

export default Contact;