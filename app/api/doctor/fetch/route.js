import { conn } from '@/app/api/Database/connect';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const [rows] = await conn.execute('SELECT id, fullName, profileImage, specialization, email FROM doctor');
    return NextResponse.json(rows); 
  } catch (error) {
    console.error('Database fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch doctors' }, { status: 500 });
  }
}
  