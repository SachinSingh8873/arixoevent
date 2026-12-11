import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface SubmissionPayload {
  kind: "registration" | "contact" | "newsletter";
  mode?: string;
  city?: string;
  category?: string;
  fullName?: string;
  company?: string;
  email: string;
  phone?: string;
  topic?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildUserConfirmationHtml(record: SubmissionPayload & { referenceId: string; receivedAt: string }) {
  const name = escapeHtml(record.fullName || "Leader");
  const ref = escapeHtml(record.referenceId);
  const selection = escapeHtml(record.category || record.topic || record.mode || record.kind);
  const city = record.city ? escapeHtml(record.city) : "India";
  const company = record.company ? escapeHtml(record.company) : "—";

  return `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; background:#f8f7f3; padding:32px 16px; color:#111622;">
      <div style="max-width:580px; margin:0 auto; background:#ffffff; border:1px solid #e6e2d8; border-radius:16px; overflow:hidden;">
        <div style="background:#111622; padding:24px 28px; border-bottom:3px solid #d4a63a;">
          <p style="margin:0; font-size:11px; letter-spacing:2.5px; text-transform:uppercase; color:#f5ebd1;">
            Arixo Event · arixoevent.in
          </p>
          <h1 style="margin:8px 0 0; font-size:22px; color:#ffffff; font-weight:600;">
            Submission Confirmed
          </h1>
        </div>
        <div style="padding:28px;">
          <p style="margin:0 0 14px; font-size:15px; line-height:1.6;">
            Dear <strong>${name}</strong>,
          </p>
          <p style="margin:0 0 20px; font-size:14px; line-height:1.6; color:#4b5565;">
            Thank you for connecting with <strong>Arixo Event</strong>. Your request has been logged by our Executive Concierge Desk. Keep your Reference ID below for priority tracking:
          </p>

          <div style="background:#f8f7f3; border:1px solid #e6e2d8; border-radius:12px; padding:18px 20px; margin-bottom:22px;">
            <p style="margin:0 0 6px; font-size:11px; letter-spacing:1.8px; text-transform:uppercase; color:#9a6c10;">
              Official Reference ID
            </p>
            <p style="margin:0; font-size:22px; font-weight:700; color:#111622; font-family:monospace;">
              ${ref}
            </p>
          </div>

          <table style="width:100%; border-collapse:collapse; font-size:13px; color:#111622;">
            <tr>
              <td style="padding:8px 0; color:#4b5565; border-bottom:1px solid #f0ede4;">Organization</td>
              <td style="padding:8px 0; font-weight:600; text-align:right; border-bottom:1px solid #f0ede4;">${company}</td>
            </tr>
            <tr>
              <td style="padding:8px 0; color:#4b5565; border-bottom:1px solid #f0ede4;">City / Edition</td>
              <td style="padding:8px 0; font-weight:600; text-align:right; border-bottom:1px solid #f0ede4;">${city}</td>
            </tr>
            <tr>
              <td style="padding:8px 0; color:#4b5565;">Track / Selection</td>
              <td style="padding:8px 0; font-weight:600; text-align:right; color:#9a6c10;">${selection}</td>
            </tr>
          </table>

          <p style="margin:22px 0 0; font-size:13px; line-height:1.6; color:#4b5565;">
            Our secretariat will follow up shortly. For immediate assistance, reply to this email or message us via WhatsApp Concierge on <strong>arixoevent.in</strong>.
          </p>
        </div>
        <div style="background:#f8f7f3; padding:14px 28px; font-size:11px; color:#4b5565; border-top:1px solid #e6e2d8;">
          Arixo Event · New Delhi & Mumbai · concierge@arixoevent.in
        </div>
      </div>
    </div>
  `;
}

function buildAdminAlertHtml(record: SubmissionPayload & { referenceId: string; receivedAt: string }) {
  const rows = [
    ["Reference ID", record.referenceId],
    ["Form Type", record.kind],
    ["Mode", record.mode || "—"],
    ["Full Name", record.fullName || "—"],
    ["Company", record.company || "—"],
    ["Email", record.email],
    ["Phone / WhatsApp", record.phone || "—"],
    ["City", record.city || "—"],
    ["Category / Tier", record.category || "—"],
    ["Topic", record.topic || "—"],
    ["Message", record.message || "—"],
    ["Received At (UTC)", record.receivedAt],
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:8px 12px; border:1px solid #e6e2d8; background:#f8f7f3; font-weight:600; width:180px;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px; border:1px solid #e6e2d8;">${escapeHtml(val)}</td>
        </tr>
      `
    )
    .join("");

  return `
    <div style="font-family: Arial, sans-serif; color:#111622;">
      <h2 style="margin-bottom:12px;">New Arixo Event Lead — ${escapeHtml(record.referenceId)}</h2>
      <table style="border-collapse:collapse; width:100%; max-width:640px; font-size:13px;">
        ${rowsHtml}
      </table>
    </div>
  `;
}

async function saveToGoogleSheet(
  record: SubmissionPayload & { referenceId: string; receivedAt: string }
) {
  const sheetUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL || process.env.ARIXO_WEBHOOK_URL;
  if (!sheetUrl) return { configured: false, ok: false };

  const res = await fetch(sheetUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    redirect: "follow",
    body: JSON.stringify(record),
  });

  if (!res.ok) {
    throw new Error(`Google Sheet webhook returned HTTP ${res.status}`);
  }
  return { configured: true, ok: true };
}

async function sendEmails(
  record: SubmissionPayload & { referenceId: string; receivedAt: string }
) {
  const adminEmail = process.env.ARIXO_NOTIFY_EMAIL || process.env.SMTP_USER;
  const userSubject = `Your Arixo Event Reference ID: ${record.referenceId}`;
  const adminSubject = `[${record.referenceId}] New ${record.kind} submission${
    record.company ? ` — ${record.company}` : ""
  }`;
  const userHtml = buildUserConfirmationHtml(record);
  const adminHtml = buildAdminAlertHtml(record);

  // Path A: SMTP / Gmail App Password via Nodemailer (recommended for instant Gmail/Workspace)
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (smtpUser && smtpPass) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const fromAddress = process.env.ARIXO_FROM_EMAIL || `Arixo Event <${smtpUser}>`;

    // 1. Send Reference ID confirmation to the user
    await transporter.sendMail({
      from: fromAddress,
      to: record.email,
      replyTo: adminEmail || smtpUser,
      subject: userSubject,
      html: userHtml,
    });

    // 2. Send Lead Notification to Admin inbox
    if (adminEmail) {
      await transporter.sendMail({
        from: fromAddress,
        to: adminEmail,
        replyTo: record.email,
        subject: adminSubject,
        html: adminHtml,
      });
    }

    return { configured: true, provider: "smtp", ok: true };
  }

  // Path B: Resend API fallback
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const fromEmail = process.env.ARIXO_FROM_EMAIL || "Arixo Event <noreply@arixoevent.in>";

    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [record.email],
        subject: userSubject,
        html: userHtml,
      }),
    });

    if (adminEmail) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [adminEmail],
          reply_to: record.email,
          subject: adminSubject,
          html: adminHtml,
        }),
      });
    }

    return { configured: true, provider: "resend", ok: true };
  }

  return { configured: false, ok: false };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SubmissionPayload;

    if (!body?.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid work email address." },
        { status: 400 }
      );
    }

    const prefix =
      body.kind === "contact"
        ? "ARX-INQ"
        : body.kind === "newsletter"
        ? "ARX-SUB"
        : "ARX-2027";
    const referenceId = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;

    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      ...body,
    };

    const [sheetResult, emailResult] = await Promise.allSettled([
      saveToGoogleSheet(record),
      sendEmails(record),
    ]);

    if (sheetResult.status === "rejected") {
      console.error("Google Sheet sync failed:", sheetResult.reason);
    }
    if (emailResult.status === "rejected") {
      console.error("Email dispatch failed:", emailResult.reason);
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      receivedAt: record.receivedAt,
      sheetSynced: sheetResult.status === "fulfilled" && sheetResult.value.ok,
      emailSent: emailResult.status === "fulfilled" && emailResult.value.ok,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
