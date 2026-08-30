import { useState } from "react";
import { personalData } from "../../data/personalData";
import { socialLinks } from "../../data/socialLinks";
import { FORMSPREE_ENDPOINT } from "../../data/contactConfig";
import Section from "../common/Section";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import { IconByKey, CopyIcon, CheckIcon } from "../../utils/icons.jsx";
import "./Contact.css";

const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.subject.trim()) errors.subject = "Subject is required.";
  if (!form.message.trim()) {
    errors.message = "Message can't be empty.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

// Sends the form to Formspree, which forwards it straight to your inbox
// with the sender's name, email, subject, and message — see
// src/data/contactConfig.js for the one-time setup this requires.
async function sendMessage(form) {
  if (!FORMSPREE_ENDPOINT) {
    return {
      ok: false,
      reason:
        "The contact form isn't connected to an email service yet — see src/data/contactConfig.js for a 5-minute setup. In the meantime, please email me directly using the address above.",
    };
  }

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: form.name,
      email: form.email,
      subject: form.subject,
      message: form.message,
    }),
  });

  if (response.ok) return { ok: true };
  return {
    ok: false,
    reason:
      "The email service rejected the submission. Please try again, or email me directly using the address above.",
  };
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — fail silently,
      // the mailto: link right next to it still works as a fallback.
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus("loading");
    try {
      const result = await sendMessage(form);
      if (result.ok) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setErrorMsg(result.reason || "Something went wrong. Please email me directly instead.");
        setStatus("error");
      }
    } catch {
      setErrorMsg(
        "Something went wrong sending your message. Please email me directly using the address above."
      );
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      <SectionHeading command="./contact --reach-out" title="Contact" />
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Let&apos;s build something.</h3>
          <p>
            Open to SDE internships and full-time roles — Java/backend, full-stack, or
            research-adjacent engineering.
          </p>
          <div className="contact-info-list">
            <div className="contact-info-row">
              <span className="mono">EMAIL</span>
              <div className="email-row">
                <a href={`mailto:${personalData.email}`}>{personalData.email}</a>
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address to clipboard"
                  title="Copy email"
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </button>
                {copied && (
                  <span className="copy-confirm mono" role="status">
                    Email copied!
                  </span>
                )}
              </div>
            </div>
            <div className="contact-info-row">
              <span className="mono">LOCATION</span>
              <span>{personalData.location}</span>
            </div>
          </div>
          <div className="contact-socials">
            {socialLinks
              .filter((l) => l.icon === "github" || l.icon === "linkedin")
              .map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-link"
                  aria-label={link.label}
                >
                  <IconByKey name={link.icon} />
                  {link.label}
                </a>
              ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <label htmlFor="name" className="mono">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              aria-invalid={!!errors.name}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-row">
            <label htmlFor="email" className="mono">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              aria-invalid={!!errors.email}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-row">
            <label htmlFor="subject" className="mono">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              aria-invalid={!!errors.subject}
            />
            {errors.subject && <span className="field-error">{errors.subject}</span>}
          </div>

          <div className="form-row">
            <label htmlFor="message" className="mono">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me a bit about the role or opportunity..."
              aria-invalid={!!errors.message}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          <Button type="submit" variant="primary" disabled={status === "loading"}>
            {status === "loading" ? "Sending…" : "Send Message"}
          </Button>

          {status === "success" && (
            <p className="form-status success" role="status" aria-live="polite">
              ✓ Thank you! Your message has been sent successfully. I&apos;ll get back to you
              soon.
            </p>
          )}
          {status === "error" && (
            <p className="form-status error" role="alert" aria-live="assertive">
              ✕ {errorMsg}
            </p>
          )}
        </form>
      </div>
    </Section>
  );
}
