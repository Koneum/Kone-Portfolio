"use server";

import nodemailer from "nodemailer";

export type SendEmailResult =
  | { success: true }
  | { success: false; error: string };

const MIN_FILL_TIME_MS = 1500;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeHeader(value: string): string {
  return value.replaceAll(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendEmail(formData: FormData): Promise<SendEmailResult> {
  // 1. Anti-bot : honeypot
  const honeypot = formData.get("website")?.toString().trim() ?? "";
  if (honeypot.length > 0) {
    return { success: true };
  }

  // 2. Anti-bot : temps de remplissage (ignore les décalages d'horloge négatifs)
  const startedAtRaw = Number(formData.get("formStartedAt"));
  if (Number.isFinite(startedAtRaw)) {
    const elapsed = Date.now() - startedAtRaw;
    if (elapsed >= 0 && elapsed < MIN_FILL_TIME_MS) {
      return { success: false, error: "too_fast" };
    }
  }

  // 3. Validation serveur
  const name = sanitizeHeader(formData.get("name")?.toString() ?? "");
  const email = sanitizeHeader(formData.get("email")?.toString() ?? "");
  const inquiry = sanitizeHeader(
    formData.get("inquiry")?.toString() ?? "Contact"
  );
  const message = (formData.get("message")?.toString() ?? "").trim();

  if (!name || !EMAIL_RE.test(email) || message.length < 20) {
    return { success: false, error: "validation_failed" };
  }

  // 4. Configuration SMTP
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 465);
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE === "true"
    : port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const fromEmail = process.env.SMTP_FROM_EMAIL || user;
  const fromName = sanitizeHeader(
    process.env.SMTP_FROM_NAME || "Portfolio Moussa Koné"
  );
  const toEmail = process.env.CONTACT_TO_EMAIL || "kone.moussa@umdynastie.net";

  if (!host || !user || !pass || !fromEmail || !Number.isFinite(port)) {
    console.error("[contact] Missing SMTP environment variables");
    return { success: false, error: "smtp_not_configured" };
  }

  // 5. Envoi via Nodemailer
  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const subject = `[Portfolio] ${inquiry} — ${name}`;
    const text = [
      `Nouveau message depuis le portfolio`,
      `Nom : ${name}`,
      `Email : ${email}`,
      `Type : ${inquiry}`,
      ``,
      message,
    ].join("\n");

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #141618;">
        <h2 style="margin: 0 0 12px;">Nouveau message depuis le portfolio</h2>
        <p style="margin: 0 0 4px;"><strong>Nom :</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0 0 4px;"><strong>Email :</strong> ${escapeHtml(email)}</p>
        <p style="margin: 0 0 16px;"><strong>Type :</strong> ${escapeHtml(inquiry)}</p>
        <div style="padding: 12px 16px; border-left: 3px solid #CFA959; background: #F7F5F0; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text,
      html,
    });

    return { success: true };
  } catch (err) {
    console.error("[contact] SMTP send failed:", err);
    return { success: false, error: "smtp_send_failed" };
  }
}
