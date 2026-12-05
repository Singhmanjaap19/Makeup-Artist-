import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { promises as fs } from "fs";
import path from "path";
import { STUDIO_INFO } from "@/data/studio";

export interface BookingPayload {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  locationType: "Studio" | "On-Location";
  notes: string;
}

interface StoredBooking extends BookingPayload {
  referenceId: string;
  createdAt: string;
  deliveryMode: "resend" | "smtp" | "saved_local";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function buildArtistEmailHtml(booking: StoredBooking): string {
  return `
    <div style="background:#FAF6F2;padding:32px 20px;font-family:Georgia,serif;color:#1B1412;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E8D5CB;border-radius:20px;overflow:hidden;">
        <div style="background:#1B1412;padding:28px 32px;color:#FAF6F2;">
          <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#C5937A;">
            New Studio Reservation Request
          </p>
          <h1 style="margin:8px 0 0;font-size:28px;font-weight:normal;">
            ${escapeHtml(STUDIO_INFO.brand)}
          </h1>
        </div>
        <div style="padding:32px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
          <p style="margin-top:0;color:#6B5B55;">
            Reference <strong style="color:#1B1412;">${escapeHtml(booking.referenceId)}</strong> received on ${new Date(booking.createdAt).toLocaleString("en-US")}.
          </p>
          <table style="width:100%;border-collapse:collapse;margin:20px 0;">
            <tr><td style="padding:8px 0;color:#6B5B55;width:140px;">Client Name</td><td style="padding:8px 0;font-weight:bold;">${escapeHtml(booking.name)}</td></tr>
            <tr><td style="padding:8px 0;color:#6B5B55;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(booking.email)}" style="color:#5E2B35;">${escapeHtml(booking.email)}</a></td></tr>
            <tr><td style="padding:8px 0;color:#6B5B55;">Phone / WhatsApp</td><td style="padding:8px 0;">${escapeHtml(booking.phone)}</td></tr>
            <tr><td style="padding:8px 0;color:#6B5B55;">Requested Service</td><td style="padding:8px 0;font-weight:bold;">${escapeHtml(booking.service)}</td></tr>
            <tr><td style="padding:8px 0;color:#6B5B55;">Preferred Date</td><td style="padding:8px 0;">${escapeHtml(booking.date)}</td></tr>
            <tr><td style="padding:8px 0;color:#6B5B55;">Setting</td><td style="padding:8px 0;">${escapeHtml(booking.locationType)}</td></tr>
          </table>
          <div style="background:#FAF6F2;border-left:3px solid #C5937A;padding:16px;border-radius:8px;">
            <p style="margin:0 0 6px;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#A87158;font-weight:bold;">
              Skin Notes &amp; Vision
            </p>
            <p style="margin:0;color:#1B1412;white-space:pre-wrap;">${escapeHtml(booking.notes || "No additional notes provided.")}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildClientConfirmationHtml(booking: StoredBooking): string {
  return `
    <div style="background:#FAF6F2;padding:32px 20px;font-family:Georgia,serif;color:#1B1412;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E8D5CB;border-radius:20px;overflow:hidden;">
        <div style="background:#1B1412;padding:28px 32px;color:#FAF6F2;">
          <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#C5937A;">
            Concierge Confirmation
          </p>
          <h1 style="margin:8px 0 0;font-size:28px;font-weight:normal;">
            Thank You, ${escapeHtml(booking.name)}
          </h1>
        </div>
        <div style="padding:32px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#6B5B55;">
          <p>We have received your reservation inquiry for <strong style="color:#1B1412;">${escapeHtml(booking.service)}</strong> on <strong style="color:#1B1412;">${escapeHtml(booking.date)}</strong> (${escapeHtml(booking.locationType)}).</p>
          <p>Your reference code is <strong style="color:#5E2B35;">${escapeHtml(booking.referenceId)}</strong>. ${escapeHtml(STUDIO_INFO.artist)}&apos;s concierge will reply within 24 hours to confirm availability and next steps.</p>
          <p style="margin-bottom:0;">Warmly,<br/><strong style="color:#1B1412;">${escapeHtml(STUDIO_INFO.brand)}</strong><br/>${escapeHtml(STUDIO_INFO.location)}</p>
        </div>
      </div>
    </div>
  `;
}

async function persistBookingLocally(booking: StoredBooking): Promise<void> {
  try {
    const dir = path.join(process.cwd(), "data");
    const filePath = path.join(dir, "bookings.json");
    await fs.mkdir(dir, { recursive: true });

    let existing: StoredBooking[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    } catch {
      // File doesn't exist yet
    }

    existing.unshift(booking);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf8");
  } catch (err) {
    // Non-fatal in read-only serverless runtimes
    console.warn("Could not write local booking log:", err);
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<BookingPayload>;

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const service = String(body.service ?? "").trim();
    const date = String(body.date ?? "").trim();
    const locationType =
      body.locationType === "On-Location" ? "On-Location" : "Studio";
    const notes = String(body.notes ?? "").trim();

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name." },
        { status: 400 }
      );
    }
    if (!email || !isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (!phone || phone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid phone or WhatsApp number." },
        { status: 400 }
      );
    }
    if (!service || !date) {
      return NextResponse.json(
        { error: "Please choose a service and preferred date." },
        { status: 400 }
      );
    }

    const referenceId = `KK-${Math.floor(1000 + Math.random() * 9000)}`;
    const artistEmail = process.env.ARTIST_EMAIL || STUDIO_INFO.email;
    const whatsappDigits = (
      process.env.ARTIST_WHATSAPP || STUDIO_INFO.whatsappNumber
    ).replace(/\D/g, "");

    const record: StoredBooking = {
      referenceId,
      name,
      email,
      phone,
      service,
      date,
      locationType,
      notes,
      createdAt: new Date().toISOString(),
      deliveryMode: "saved_local",
    };

    const subject = `New Reservation (${referenceId}): ${service} — ${name}`;
    const artistHtml = buildArtistEmailHtml(record);
    const clientHtml = buildClientConfirmationHtml(record);

    // 1. Try Resend API if RESEND_API_KEY is configured
    if (process.env.RESEND_API_KEY) {
      const fromEmail =
        process.env.RESEND_FROM_EMAIL ||
        `${STUDIO_INFO.brand} <onboarding@resend.dev>`;

      const resendResp = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [artistEmail],
          reply_to: email,
          subject,
          html: artistHtml,
        }),
      });

      if (!resendResp.ok) {
        const errText = await resendResp.text();
        console.error("Resend delivery failed:", errText);
        return NextResponse.json(
          { error: "Email service rejected the request. Check Resend configuration." },
          { status: 502 }
        );
      }

      // Best-effort client acknowledgment
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: `We received your inquiry (${referenceId}) — ${STUDIO_INFO.brand}`,
          html: clientHtml,
        }),
      }).catch(() => undefined);

      record.deliveryMode = "resend";
    }
    // 2. Otherwise try Nodemailer SMTP if SMTP credentials are configured
    else if (
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    ) {
      const port = Number(process.env.SMTP_PORT || 587);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"${STUDIO_INFO.brand} Concierge" <${process.env.SMTP_USER}>`,
        to: artistEmail,
        replyTo: email,
        subject,
        html: artistHtml,
      });

      await transporter
        .sendMail({
          from: `"${STUDIO_INFO.brand}" <${process.env.SMTP_USER}>`,
          to: email,
          subject: `We received your inquiry (${referenceId}) — ${STUDIO_INFO.brand}`,
          html: clientHtml,
        })
        .catch(() => undefined);

      record.deliveryMode = "smtp";
    }

    await persistBookingLocally(record);

    const summaryText = [
      `Hello ${STUDIO_INFO.artist}, I would like to reserve an appointment.`,
      `Ref: ${referenceId}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Date: ${date} (${locationType})`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
      summaryText
    )}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      artistEmail
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      summaryText
    )}`;
    const mailtoUrl = `mailto:${encodeURIComponent(
      artistEmail
    )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      summaryText
    )}`;

    return NextResponse.json({
      ok: true,
      referenceId,
      deliveryMode: record.deliveryMode,
      whatsappUrl,
      gmailUrl,
      mailtoUrl,
    });
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Unable to process reservation right now. Please try again." },
      { status: 500 }
    );
  }
}
