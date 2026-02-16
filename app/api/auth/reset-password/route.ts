// app/api/auth/reset-password/route.ts
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { Admin } from '@/lib/models/admin';

export async function POST(req: Request) {
  try {
    const { email } = await req.json();
    const admin = await Admin.findOne({ where: { email } });
    if (!admin || !admin.isActive) {
      return NextResponse.json({ success: true, message: 'If account exists, reset link sent' });
    }
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    admin.resetToken = hashedToken;
    admin.resetTokenExpiry = new Date(Date.now() + 1000 * 60 * 15);
    await admin.save();
    const resetUrl = `${process.env.APP_URL}/reset-password?token=${resetToken}`;
    const transporter = nodemailer.createTransport({
      host: 'smtp-relay.brevo.com',
      port: 587,
      auth: {
        user: process.env.BREVO_SMTP_USER,
        pass: process.env.BREVO_SMTP_PASS,
      },
    });
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: admin.email,
      subject: 'Reset Your Password',
      html: `<a href="${resetUrl}">Reset Password</a>`,
    });
    return NextResponse.json({ success: true, message: 'Reset link sent' });
  } catch (err) {
    console.error('FORGOT PASSWORD ERROR:', err);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}