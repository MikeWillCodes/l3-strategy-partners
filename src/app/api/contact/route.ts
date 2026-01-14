import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const contactSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(7),
  industry: z.string().min(1),
  erpSystem: z.string().min(1),
  annualSpendRange: z.string().min(1),
  categories: z.array(z.string()).min(1),
  dataAvailability: z.string().min(1),
  urgentRenewals: z.string().min(1),
  topVendors: z.string().optional(),
  notes: z.string().optional(),
});

const maxAttachmentSizeBytes = 10 * 1024 * 1024;

const getString = (formData: FormData, key: string) => {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
};

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const categories = formData.getAll("categories").map((value) => String(value)).filter(Boolean);
    const attachment = formData.get("attachment");

    const validatedData = contactSchema.parse({
      name: getString(formData, "name"),
      title: getString(formData, "title"),
      company: getString(formData, "company"),
      email: getString(formData, "email"),
      phone: getString(formData, "phone"),
      industry: getString(formData, "industry"),
      erpSystem: getString(formData, "erpSystem"),
      annualSpendRange: getString(formData, "annualSpendRange"),
      categories,
      dataAvailability: getString(formData, "dataAvailability"),
      urgentRenewals: getString(formData, "urgentRenewals"),
      topVendors: getString(formData, "topVendors") || undefined,
      notes: getString(formData, "notes") || undefined,
    });

    const recipient = process.env.CONTACT_RECIPIENT || "hello@l3strategypartners.com";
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

    const attachmentFile =
      attachment instanceof File && attachment.size > 0
        ? attachment
        : null;

    const attachments = [];
    if (attachmentFile) {
      if (attachmentFile.size > maxAttachmentSizeBytes) {
        return NextResponse.json(
          { success: false, message: "Attachment exceeds 10MB limit." },
          { status: 400 }
        );
      }
      const buffer = Buffer.from(await attachmentFile.arrayBuffer());
      attachments.push({
        filename: attachmentFile.name,
        content: buffer,
        contentType: attachmentFile.type || "application/octet-stream",
      });
    }

    const internalMessage = `
New recovery estimate request

Name: ${validatedData.name}
Title: ${validatedData.title}
Company: ${validatedData.company}
Email: ${validatedData.email}
Phone: ${validatedData.phone}
Industry: ${validatedData.industry}
ERP or accounting system: ${validatedData.erpSystem}
Annual spend range: ${validatedData.annualSpendRange}
Categories: ${validatedData.categories.join(", ")}
Data availability: ${validatedData.dataAvailability}
Urgent renewals in next 60 days: ${validatedData.urgentRenewals}
Top vendors: ${validatedData.topVendors || "Not provided"}
Notes: ${validatedData.notes || "Not provided"}

Submitted at: ${new Date().toISOString()}
User agent: ${request.headers.get("user-agent")}
IP: ${request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip")}
    `.trim();

    const confirmationMessage = `
Hi ${validatedData.name},

Thanks for requesting a recovery estimate from L3 Strategy Partners. We have received your details and will respond within 24 hours with next steps.

Summary of your request:
Company: ${validatedData.company}
Categories: ${validatedData.categories.join(", ")}
Data availability: ${validatedData.dataAvailability}
Urgent renewals: ${validatedData.urgentRenewals}

If you need to add context, reply to this email.

L3 Strategy Partners
Spend Recovery
    `.trim();

    await Promise.all([
      transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: validatedData.email,
        subject: `Recovery Estimate Request: ${validatedData.company}`,
        text: internalMessage,
        attachments,
      }),
      transporter.sendMail({
        from: fromAddress,
        to: validatedData.email,
        subject: "We received your recovery estimate request",
        text: confirmationMessage,
      }),
    ]);

    return NextResponse.json(
      { 
        success: true, 
        message: "Thank you. We will respond within 24 hours." 
      },
      { status: 200 }
    );
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Invalid form data", 
          errors: error.issues 
        },
        { status: 400 }
      );
    }
    
    console.error("Contact form error:", error);
    return NextResponse.json(
      { 
        success: false, 
        message: "An error occurred while processing your request" 
      },
      { status: 500 }
    );
  }
}
