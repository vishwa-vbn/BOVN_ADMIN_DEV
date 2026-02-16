// app/api/partners/route.ts
import { NextResponse } from 'next/server';
import { Partner } from '@/lib/models/partner';

export async function GET() {
  const partners = await Partner.findAll();
  return NextResponse.json(partners);
}

export async function POST(req: Request) {
  const data = await req.json();
  const partner = await Partner.create(data);
  return NextResponse.json(partner);
}