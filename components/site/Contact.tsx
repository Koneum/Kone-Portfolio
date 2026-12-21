"use client";

import React, { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { useSite } from "@/lib/site";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  LOCATION,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
} from "@/lib/i18n";
import { sendEmail } from "@/actions/sendEmail";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const { t, lang } = useSite();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [startedAt, setStartedAt] = useState(() => Date.now());

  const validate = (fd: FormData) => {
    const e: Record<string, string> = {};
    if (!fd.get("name")?.toString().trim()) e.name = t.contact.required;
    const email = fd.get("email")?.toString().trim() ?? "";
    if (!email) e.email = t.contact.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = t.contact.invalidEmail;
    const msg = fd.get("message")?.toString().trim() ?? "";
    if (msg.length < 20) e.message = t.contact.tooShort;
    return e;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const errs = validate(fd);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setStatus("idle");
      return;
    }
    setStatus("loading");
    try {
      const res = await sendEmail(fd);
      if (res?.success) {
        form.reset();
        setStartedAt(Date.now());
        setStatus("success");
      } else {
        console.error("[contact] sendEmail failed:", res);
        setStatus("error");
      }
    } catch (err) {
      console.error("[contact] server action threw:", err);
      setStatus("error");
    }
  };

  const errorText = (field: string) =>
    errors[field] ? (
      <p className="mt-1 text-xs" style={{ color: "#e0705f" }} role="alert">
        {errors[field]}
      </p>
    ) : null;

  return (
    <section id="contact" className="px-6 py-24 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow label-caps">— {t.contact.eyebrow}</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            {t.contact.title}
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Form */}
          <motion.form
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Anti-bot: honeypot + render timestamp (hidden from humans) */}
            <div
              aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", top: "-9999px", height: 0, overflow: "hidden" }}
            >
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
              <input type="hidden" name="formStartedAt" value={startedAt} />
            </div>

            <div>
              <label htmlFor="name" className="label-caps mb-1 block" style={{ color: "var(--text-muted)" }}>
                {t.contact.name}
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t.contact.namePlaceholder}
                className="field"
              />
              {errorText("name")}
            </div>

            <div>
              <label htmlFor="email" className="label-caps mb-1 block" style={{ color: "var(--text-muted)" }}>
                {t.contact.email}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t.contact.emailPlaceholder}
                className="field"
              />
              {errorText("email")}
            </div>

            <div>
              <label htmlFor="inquiry" className="label-caps mb-1 block" style={{ color: "var(--text-muted)" }}>
                {t.contact.inquiry}
              </label>
              <select id="inquiry" name="inquiry" className="field" defaultValue={t.contact.inquiryOptions[0]}>
                {t.contact.inquiryOptions.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="message" className="label-caps mb-1 block" style={{ color: "var(--text-muted)" }}>
                {t.contact.message}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                minLength={20}
                placeholder={t.contact.messagePlaceholder}
                className="field resize-y"
              />
              {errorText("message")}
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                aria-busy={status === "loading"}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "loading" ? t.contact.sending : status === "success" ? "✓" : t.contact.submit}
              </button>
              {status === "success" && (
                <p className="text-sm" style={{ color: "var(--status-ok)" }} role="status">
                  {t.contact.success}
                </p>
              )}
              {status === "error" && (
                <p className="text-sm" style={{ color: "#e0705f" }} role="alert">
                  {t.contact.error}{" "}
                  <a href={`mailto:${EMAIL}`} className="underline" style={{ color: "var(--accent)" }}>
                    {EMAIL}
                  </a>
                </p>
              )}
            </div>
          </motion.form>

          {/* Info column */}
          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <dt className="label-caps mb-2" style={{ color: "var(--text-muted)" }}>
                <Mail size={13} className="mr-1.5 inline" aria-hidden="true" />
                {t.contact.info.email}
              </dt>
              <dd>
                <a href={`mailto:${EMAIL}`} className="text-lg font-medium transition-colors hover:text-[var(--accent)]">
                  {EMAIL}
                </a>
              </dd>
            </div>

            <div>
              <dt className="label-caps mb-2" style={{ color: "var(--text-muted)" }}>
                <MessageCircle size={13} className="mr-1.5 inline" aria-hidden="true" />
                {t.contact.info.whatsapp}
              </dt>
              <dd>
                <a href={PHONE_TEL} className="text-lg font-medium transition-colors hover:text-[var(--accent)]">
                  {PHONE_DISPLAY}
                </a>
                <span className="mx-2" style={{ color: "var(--text-muted)" }} aria-hidden="true">·</span>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-sm underline-offset-4 hover:underline" style={{ color: "var(--accent)" }}>
                  {t.contact.info.whatsappLink}
                </a>
              </dd>
            </div>

            <div>
              <dt className="label-caps mb-2" style={{ color: "var(--text-muted)" }}>
                {t.contact.info.basedIn}
              </dt>
              <dd className="text-lg font-medium">{LOCATION[lang]}</dd>
            </div>

            <div>
              <dt className="label-caps mb-2" style={{ color: "var(--text-muted)" }}>
                {t.contact.info.elsewhere}
              </dt>
              <dd className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]">
                  GitHub <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]">
                  LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </dd>
            </div>
          </motion.dl>
        </div>

        {/* Footer */}
        <footer
          className="mt-24 flex flex-col items-start justify-between gap-2 border-t pt-6 text-sm sm:flex-row sm:items-center"
          style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
        >
          <p>{t.contact.footer.left}</p>
          <p>{t.contact.footer.right}</p>
        </footer>
      </div>
    </section>
  );
}
