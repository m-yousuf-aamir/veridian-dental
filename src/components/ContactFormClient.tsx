"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-sm border border-hairline bg-card p-8 space-y-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 text-brass" />
          <h3 className="font-editorial text-2xl text-ink">Message Received</h3>
        </div>
        <p className="text-sm leading-relaxed text-ink-secondary">
          Thank you, {name}. Your inquiry regarding{" "}
          <strong className="font-medium text-ink">{topic}</strong> has been
          logged for Claire Bennett&apos;s desk. (Illustrative clinical demo —
          no live email was transmitted.)
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setMessage("");
          }}
          className="inline-flex min-h-[44px] items-center rounded-sm border border-hairline-strong px-5 text-xs font-medium uppercase tracking-[0.12em] text-ink hover:border-brass transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-sm border border-hairline bg-card p-6 sm:p-8 space-y-5"
    >
      <div>
        <p className="eyebrow text-brass">Direct Studio Inquiry</p>
        <h2 className="mt-2 font-editorial text-3xl font-normal text-ink">
          Write to our coordinator desk
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="contact-phone"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
          >
            Phone (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(512) 555-0100"
            className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="contact-topic"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
          >
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="min-h-[46px] w-full rounded-sm border border-hairline bg-canvas px-3.5 text-sm text-ink focus:border-brass focus:outline-none"
          >
            <option>General Inquiry</option>
            <option>Fee &amp; Insurance Documentation</option>
            <option>Sedation &amp; Recovery Questions</option>
            <option>Records &amp; CBCT Transfer</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How may our studio assist you?"
          className="w-full rounded-sm border border-hairline bg-canvas p-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-brass focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-brand px-7 text-xs font-medium uppercase tracking-[0.12em] text-brand-fg hover:bg-brand-hover transition-colors"
      >
        Send Inquiry
      </button>
    </form>
  );
}
