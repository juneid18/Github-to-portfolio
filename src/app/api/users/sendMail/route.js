import { NextResponse } from 'next/server';
import { sendmail } from '@/helper/mailer';

export async function POST(request) {
  try {
    const { email, otp } = await request.json();
    await sendmail({ email, otp });
    return NextResponse.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}