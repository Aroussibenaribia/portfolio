import { NextResponse } from "next/server";

const DEFAULT_RECIPIENT = "benaribiaaroussi@gmail.com";
const DEFAULT_FROM = "Portfolio Contact <onboarding@resend.dev>";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silently accept spam bots that fill the hidden honeypot field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ success: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please provide your name, email, and message." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (name.length > 120 || email.length > 180 || subject.length > 200 || message.length > 5000) {
    return NextResponse.json(
      { error: "One or more fields exceed the maximum allowed length." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured on the server yet (missing RESEND_API_KEY). Please use the email app button below or email directly.",
        code: "EMAIL_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  const toEmail = process.env.CONTACT_EMAIL || DEFAULT_RECIPIENT;
  const fromEmail = process.env.RESEND_FROM || DEFAULT_FROM;
  const emailSubject = subject
    ? `[Portfolio] ${subject}`
    : `[Portfolio] New message from ${name}`;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject || "No subject");
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br />");

  const html = `
    <div style="font-family: system-ui, -apple-system, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
      <h2 style="margin: 0 0 12px; color: #4f46e5;">New Portfolio Message</h2>
      <p style="margin: 4px 0;"><strong>Name:</strong> ${safeName}</p>
      <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
      <p style="margin: 4px 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
      <div style="padding: 16px; background: #f8fafc; border-left: 4px solid #4f46e5; border-radius: 6px;">
        ${safeMessage}
      </div>
      <p style="margin-top: 16px; font-size: 12px; color: #64748b;">
        Sent from your portfolio contact form. Reply directly to respond to ${safeName}.
      </p>
    </div>
  `;

  const text = [
    "New Portfolio Message",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject || "No subject"}`,
    "",
    message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: emailSubject,
        html,
        text,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => "");
      console.error("Resend API error:", res.status, errorText);
      return NextResponse.json(
        { error: "Failed to send message via email provider. Please try again or email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message sent successfully! Thank you for reaching out.",
    });
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      { error: "Network error while sending email. Please try again or email directly." },
      { status: 500 }
    );
  }
}
