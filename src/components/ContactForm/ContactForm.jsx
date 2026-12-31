import { useState } from "react";
import "./ContactForm.css";

// Netlify Forms receives the messages. It finds the form by name through the
// static copy in index.html, so a field added here has to be added there too.
export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error(`Netlify answered ${res.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="contactForm" role="status">
        <h2>Thank you!</h2>
        <p>I have received your message and will come back to you soon.</p>
        <button
          className="pill pill--dark"
          type="button"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="contactForm" name="contact" onSubmit={onSubmit}>
      <h2>Let's build something cool together</h2>
      <input type="hidden" name="form-name" value="contact" />
      <input
        type="hidden"
        name="subject"
        value="Mesaj nou de pe siteul personal"
      />
      <input
        type="text"
        name="_honey"
        tabIndex="-1"
        autoComplete="off"
        className="contact__honey"
      />
      <label htmlFor="name">Name</label>
      <input name="name" id="name" placeholder="James Roberts" required />
      <label htmlFor="email">Email</label>
      <input
        name="email"
        id="email"
        type="email"
        placeholder="Email"
        required
      />
      <label htmlFor="message">Message</label>
      <textarea
        name="message"
        id="message"
        placeholder="Message"
        rows="3"
        required
      />
      <button
        className="pill pill--dark"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send"}
      </button>
      {status === "error" && (
        <p role="alert">Message was not sent. Please try again.</p>
      )}
    </form>
  );
}
