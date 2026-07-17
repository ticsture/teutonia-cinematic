"use client";

import { useState } from "react";

export function ContactForm() {
  const [notice, setNotice] = useState(false);
  return (
    <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setNotice(true); }} aria-describedby="form-note">
      <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" required /></div>
      <div className="field"><label htmlFor="email">E-Mail</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
      <div className="field field--full"><label htmlFor="subject">Worum geht es?</label><select id="subject" name="subject"><option>Kennenlernen</option><option>Zimmer im Teutonenhaus</option><option>Veranstaltung</option><option>Allgemeine Anfrage</option></select></div>
      <div className="field field--full"><label htmlFor="message">Nachricht</label><textarea id="message" name="message" rows={4} required /></div>
      <div className="field--full form-bottom"><p id="form-note">Mit dem Absenden werden noch keine Daten übertragen. Der sichere Versandweg wird derzeit eingerichtet.</p><button className="button button--dark" type="submit">Nachricht vorbereiten <span>↗</span></button></div>
      {notice && <p className="form-notice" role="status">Danke für dein Interesse. Der Formularversand ist noch nicht eingerichtet. Bitte schreibe uns direkt an <a href="mailto:info@teutonia.saarland">info@teutonia.saarland</a>.</p>}
    </form>
  );
}
