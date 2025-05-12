import { conn } from '@/app/api/Database/connect';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json({ error: 'Appointment ID is required' }, { status: 400 });
    }

    const updateQuery = `
      UPDATE appointments
      SET status = 'cancelled'
      WHERE id = ?
    `;
    const [result] = await conn.execute(updateQuery, [id]);

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'No appointment found with that ID' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Appointment cancelled successfully' });
  } catch (error) {
    console.error('Error cancelling appointment:', error);
    return NextResponse.json({ error: 'Failed to cancel appointment' }, { status: 500 });
  }
}
