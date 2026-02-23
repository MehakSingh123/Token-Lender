import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

// Initialize Supabase (Backend Client)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    // 1. SAVE TO DATABASE (Supabase/Postgres)
    // This ensures you have a record even if the email fails
    const { error: dbError } = await supabase
      .from('contact_inquiries')
      .insert([{ name, email, message }]);

    if (dbError) {
      console.error('Database Error:', dbError);
      return NextResponse.json({ error: "Failed to save to database" }, { status: 500 });
    }

    // 2. SEND THE EMAIL (Resend)
    const data = await resend.emails.send({
      from: 'onboarding@resend.dev', 
      to: 'mehakveersingh123@gmail.com', 
      subject: `New Inquiry from ${name}`,
      reply_to: email, 
      html: `
      <div style="background-color: #f8fafc; padding: 50px 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
          <div style="background-color: #000810; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 2px; font-weight: 900; text-transform: uppercase;">
              Token<span style="color: #a78bfa;">Lender</span>
            </h1>
          </div>
          <div style="padding: 40px;">
            <h2 style="margin: 0 0 24px 0; color: #1e293b; font-size: 18px; font-weight: 700; border-bottom: 1px solid #f1f5f9; padding-bottom: 10px;">
              New Inquiry Received
            </h2>
            <div style="margin-bottom: 24px;">
              <p style="margin: 0 0 4px 0; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8;">From</p>
              <p style="margin: 0; font-size: 16px; color: #334155; font-weight: 500;">
                ${name} <span style="color: #94a3b8; font-size: 14px; font-weight: 400;">&lt;${email}&gt;</span>
              </p>
            </div>
            <div style="margin-bottom: 32px;">
              <p style="margin: 0 0 8px 0; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; color: #94a3b8;">Message</p>
              <div style="background-color: #f8fafc; border-radius: 12px; padding: 20px; border: 1px solid #f1f5f9; color: #475569; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</div>
            </div>
            <div style="text-align: center;">
              <a href="mailto:${email}" style="display: inline-block; background-color: #000810; color: #ffffff; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;">
                Reply to Message
              </a>
            </div>
          </div>
          <div style="background-color: #f8fafc; padding: 20px; text-align: center; border-top: 1px solid #f1f5f9;">
            <p style="margin: 0; font-size: 11px; color: #94a3b8; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
              TokenLender Infrastructure &copy; 2026
            </p>
          </div>
        </div>
      </div>
    `,
    });

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}