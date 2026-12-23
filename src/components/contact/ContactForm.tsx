"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import { AmberDot } from "@/components/ui/AmberDot";

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fieldClass =
  "mt-2 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-3.5 py-2.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 transition-[border-color,box-shadow] duration-200 ease-out focus:border-[var(--amber)] focus:shadow-[0_0_0_3px_rgba(255,159,28,0.28)] focus:outline-none focus-visible:outline-none";

type FormStatus = "idle" | "submitting" | "success" | "error" | "mailto";

function buildMailtoUrl(
  name: string,
  email: string,
  projectType: string,
  message: string
) {
  const subject = `Project inquiry from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Project type: ${projectType}`,
    "",
    "Project details:",
    message,
  ].join("\n");

  return `mailto:${site.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

// Project inquiry form posting to Formspree with validation, honeypot spam protection, and mailto fallbacks.
export function ContactForm() {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("Web App / Website");
  const [message, setMessage] = useState("");
  const [gotcha, setGotcha] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      setStatus("idle");
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      setStatus("idle");
      return;
    }

    if (trimmedMessage.length < 10) {
      setError("Please share at least 10 characters about your project.");
      setStatus("idle");
      return;
    }

    setError("");
    const directEmailUrl = buildMailtoUrl(
      trimmedName,
      trimmedEmail,
      projectType,
      trimmedMessage
    );
    setMailtoHref(directEmailUrl);

    // Silently treat filled honeypot submissions as handled spam.
    if (gotcha) {
      setStatus("success");
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus("mailto");
      window.location.href = directEmailUrl;
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          projectType,
          message: trimmedMessage,
          _gotcha: gotcha,
        }),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`);
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[var(--amber)]/50 bg-[var(--bg-surface)] p-6 sm:p-8"
      >
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          className="h-9 w-9 text-[var(--amber-text)]"
        >
          <motion.path
            d="M5 13l4 4L19 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: "easeOut" }}
          />
        </motion.svg>
        <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[var(--amber-text)]">
          <AmberDot />
          <span>Message sent</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">
          Thanks, {name.trim() || "there"}.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          Your project brief is on its way. I&apos;ll get back to you at{" "}
          {email.trim() || "your email"} within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setError("");
            setName("");
            setEmail("");
            setMessage("");
            setGotcha("");
          }}
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg border border-[var(--border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--amber)] cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor="contact-gotcha">Leave this field empty</label>
        <input
          id="contact-gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={gotcha}
          onChange={(e) => setGotcha(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(error) && !name.trim()}
            className={`${fieldClass} min-h-11`}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[var(--text-primary)]"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            aria-invalid={Boolean(error) && !EMAIL_PATTERN.test(email.trim())}
            className={`${fieldClass} min-h-11`}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-type"
          className="block text-sm font-medium text-[var(--text-primary)]"
        >
          Project type
        </label>
        <select
          id="contact-type"
          name="projectType"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className={`${fieldClass} min-h-11`}
        >
          <option value="Web App / Website">Web App / Website</option>
          <option value="Web3 / dApp Development">
            Web3 / dApp Development
          </option>
          <option value="Full-Stack Consulting">Full-Stack Consulting</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-[var(--text-primary)]"
        >
          Project details
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me what you're building, your timeline, and any links or goals."
          aria-invalid={Boolean(error) && message.trim().length < 10}
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div aria-live="polite">
        {error ? (
          <p role="alert" className="text-sm text-[var(--amber-text)]">
            {error}
          </p>
        ) : null}
        {status === "submitting" ? (
          <p className="text-sm text-[var(--text-muted)]">
            Sending your message&hellip;
          </p>
        ) : null}
        {status === "mailto" ? (
          <p className="text-sm text-[var(--text-muted)]">
            Opening your email app with your project details. You can also{" "}
            <a
              href={mailtoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--amber-text)] underline underline-offset-4"
            >
              Email me directly
            </a>
            .
          </p>
        ) : null}
        {status === "error" ? (
          <p className="text-sm text-[var(--text-muted)]">
            Something went wrong while sending your message. Please try again
            or{" "}
            <a
              href={mailtoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--amber-text)] underline underline-offset-4"
            >
              Email me directly
            </a>
            .
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-6 py-3 text-base font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--amber)] hover:text-[var(--amber-text)] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        <p className="text-xs text-[var(--text-muted)]">
          Prefer a faster reply? Use WhatsApp or email above.
        </p>
      </div>
    </form>
  );
}
