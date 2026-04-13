import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  company: z.string().min(1),
  phone: z.string().optional(),
  interest: z.string().min(1),
  message: z.string().min(1),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validatedData = contactSchema.parse(body);

    const recipient = process.env.CONTACT_RECIPIENT || "info@l3strategypartners.com";
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpSecure = process.env.SMTP_SECURE === "true";
    const fromAddress = process.env.SMTP_FROM || smtpUser || recipient;

    if (!smtpHost || !smtpUser || !smtpPass) {
      return NextResponse.json(
        { success: false, message: "Email is not configured on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const internalMessage = `
New inquiry from ${validatedData.company}

Name: ${validatedData.name}
Email: ${validatedData.email}
Company: ${validatedData.company}
Phone: ${validatedData.phone || "Not provided"}
Area of interest: ${validatedData.interest}

Message:
${validatedData.message}

Submitted at: ${new Date().toISOString()}
User agent: ${request.headers.get("user-agent")}
IP: ${request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip")}
    `.trim();

    const confirmationMessage = `
Hi ${validatedData.name},

Thanks for reaching out to L3 Strategy Partners. We received your message and will respond within one business day.

Summary:
Company: ${validatedData.company}
Area of interest: ${validatedData.interest}

If you need to add context, reply to this email.

L3 Strategy Partners
Technology Consulting
    `.trim();

    await Promise.all([
      transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: validatedData.email,
        subject: `New Inquiry: ${validatedData.company} — ${validatedData.interest}`,
        text: internalMessage,
      }),
      transporter.sendMail({
        from: fromAddress,
        to: validatedData.email,
        subject: "We received your message — L3 Strategy Partners",
        text: confirmationMessage,
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Message received. We'll respond within one business day.",
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid form data",
          errors: error.issues,
        },
        { status: 400 }
      );
    }

    console.error("Contact form error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "An error occurred while processing your request",
      },
      { status: 500 }
    );
  }
}
