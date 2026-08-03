import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const TO_ADDRESS = "day1difter@gmail.com";

export async function POST(request: Request) {
  let body: {
    type?: string;
    name?: string;
    email?: string;
    message?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const message = body.message?.trim();
  if (!message) {
    return NextResponse.json({ error: "Message is required" }, { status: 400 });
  }

  const isChat = body.type === "chat";
  const subject = isChat
    ? "New live chat message — WagerHub"
    : `New contact form message from ${body.name ?? "Unknown"} — WagerHub`;

  const text = [
    isChat ? "Live chat message:" : "Contact form submission:",
    "",
    body.name ? `Name: ${body.name}` : null,
    body.email ? `Email: ${body.email}` : null,
    "",
    message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  // Without SMTP credentials (local dev), log the message instead of failing
  // so the UI flow stays testable. Configure .env.local for real delivery.
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.log(`[contact] SMTP not configured — would send to ${TO_ADDRESS}:`);
    console.log(text);
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"WagerHub" <${SMTP_USER}>`,
      to: TO_ADDRESS,
      replyTo: body.email || undefined,
      subject,
      text,
    });

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("[contact] Failed to send email:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
