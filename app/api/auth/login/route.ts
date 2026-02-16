// app/api/auth/login/route.ts
import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { signToken } from '@/lib/jwt';
import { Admin } from '@/lib/models/admin';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    const admin = await Admin.findOne({ where: { email } });
    if (!admin || !admin.isActive) {
      return NextResponse.json({ error: 'Invalid email or account not active' }, { status: 401 });
    }
    const isValid = await bcrypt.compare(password, admin.password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }
    const token = signToken({ id: admin.id, email: admin.email, role: admin.role });
    const userData = {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
      isActive: admin.isActive,
    };
    const response = NextResponse.json({ success: true, message: 'Login successful', user: userData });
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/',
      maxAge: 60 * 60 * 2,
    });
    return response;
  } catch (err) {
    console.error('LOGIN ERROR:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}