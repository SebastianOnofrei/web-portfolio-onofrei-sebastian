import { useState } from "react";
import "./ContactForm.css";

const TARGET = "586c9bf8e6dc67c25cd7811de816f5df";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${TARGET}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...data,
          _subject: "Mesaj nou de pe siteul personal",
        }),
      });
      const json = await res.json();
      if (!res.ok || String(json.success) !== "true")
        throw new Error(json.message);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="contact" role="status">
        <h1>Thank you!</h1>
        <p>I have received your message and will come back to you soon.</p>
        <button type="button" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contactForm" onSubmit={onSubmit}>
      <h1>Contact</h1>
      <input
        type="text"
        name="_honey"
        tabIndex="-1"
        autoComplete="off"
        className="contact__honey"
      />
      <input name="name" placeholder="Nume" aria-label="Nume" required />
      <input
        name="email"
        type="email"
        placeholder="Email"
        aria-label="Email"
        required
      />
      <textarea
        name="message"
        placeholder="Mesaj"
        aria-label="Mesaj"
        rows="6"
        required
      />
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Se trimite..." : "Trimite"}
      </button>
      {status === "error" && (
        <p role="alert">Mesajul nu s-a trimis. Te rog să încerci din nou.</p>
      )}
    </form>
  );
}
