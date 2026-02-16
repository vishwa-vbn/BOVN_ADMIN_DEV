// app/api/auth/register/route.ts
import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { Admin } from '@/lib/models/admin';

export async function POST(req: Request) {
  try {
    const { name, email, password, role } = await req.json();
    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await Admin.create({ name, email, password: hashedPassword, role });
    return NextResponse.json({ success: true, admin });
  } catch (err) {
    console.error('REGISTER ERROR:', err);
    return NextResponse.json({ error: 'Failed to register' }, { status: 500 });
  }
}