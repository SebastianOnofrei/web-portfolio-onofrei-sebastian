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
    <form className="contactForm" onSubmit={onSubmit}>
      <h2>Let's build something cool together</h2>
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
