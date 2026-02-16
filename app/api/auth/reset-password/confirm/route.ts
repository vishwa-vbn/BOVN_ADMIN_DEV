// app/api/auth/reset-password/confirm/route.ts
import { NextResponse } from 'next/server';
import crypto from 'crypto';
import bcrypt from 'bcrypt';
import { Admin } from '@/lib/models/admin';
import { Op } from 'sequelize';

export async function POST(req: Request) {
  try {
    const { token, password } = await req.json();

    if (!token || !password) {
      return NextResponse.json({ error: 'Token and new password are required' }, { status: 400 });
    }

    // Hash the incoming token the same way it was stored
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    // Find admin with matching reset token + not expired
    const admin = await Admin.findOne({
      where: {
        resetToken: hashedToken,
        resetTokenExpiry: { [Op.gt]: new Date() }, // Sequelize syntax for > now
      },
    });

    if (!admin) {
      return NextResponse.json({ error: 'Invalid or expired reset token' }, { status: 400 });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password & clear reset token fields
    await admin.update({
      password: hashedPassword,
      resetToken: null,
      resetTokenExpiry: null,
    });

    return NextResponse.json({
      success: true,
      message: 'Password has been reset successfully',
    });
  } catch (err) {
    console.error('RESET PASSWORD CONFIRM ERROR:', err);
    return NextResponse.json({ error: 'Failed to reset password' }, { status: 500 });
  }
}