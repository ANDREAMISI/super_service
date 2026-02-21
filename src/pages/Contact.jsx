import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_o84bxkl",
      "template_6zozmol",
      form.current,
      "jwniokVu077ioURjn"
    ).then(
      () => {
        setStatus("Message envoyé avec succès !");
        form.current.reset();
      },
      () => {
        setStatus("Erreur lors de l'envoi.");
      }
    );
  };

  return (
    <div className="page">
      <h1>Contactez-nous</h1>

      <form ref={form} onSubmit={sendEmail} className="contact_form">
        <input type="text" name="user_name" placeholder="Votre nom" required />
        <input type="email" name="user_email" placeholder="Votre email" required />
        <textarea name="message" placeholder="Votre message" required />
        <button type="submit">Envoyer</button>
      </form>

      {status && <p className="status">{status}</p>}
    </div>
  );
}

export default Contact;