import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";

const schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }

    const { name, email, phone, message } = parsed.data;

    // Insert into Supabase
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY,
        { auth: { autoRefreshToken: false, persistSession: false } }
      );
      const { error: dbError } = await supabase
        .from("inquiries")
        .insert({ name, email, phone: phone || null, message, source: "contact_form" });
      if (dbError) {
        console.error("[contact] Supabase error:", dbError);
      }
    }

    // Send email via Resend
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);

      // Notification to Loraine
      await resend.emails.send({
        from: "GrowChangeStriveThrive <no-reply@growchangestrivethrive.com>",
        to: "loraine.dryden@gmail.com",
        subject: `New enquiry from ${name}`,
        html: `
          <h2>New Contact Form Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-line;">${message}</p>
        `,
      });

      // Auto-reply to enquirer
      await resend.emails.send({
        from: "Loraine Dryden <no-reply@growchangestrivethrive.com>",
        to: email,
        subject: "Thank you for your enquiry — GrowChangeStriveThrive",
        html: `
          <p>Dear ${name},</p>
          <p>Thank you for reaching out. I have received your message and will be in touch with you shortly.</p>
          <p>If your matter is urgent, please feel free to call me directly on <a href="tel:+447498360066">+44 749 836 0066</a>.</p>
          <br />
          <p>Warm regards,</p>
          <p><strong>Loraine Dryden</strong><br />
          Registered Counselling Psychologist<br />
          GrowChangeStriveThrive<br />
          40 Court Road, Malvern, WR14 3BP</p>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "An unexpected error occurred. Please try again." }, { status: 500 });
  }
}
