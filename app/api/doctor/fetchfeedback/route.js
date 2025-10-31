import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
});

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const email = url.searchParams.get('email');

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // 1. Get doctor_id using email
    const [doctorRows] = await pool.query(
      'SELECT id FROM doctor WHERE email = ?',
      [email]
    );

    if (doctorRows.length === 0) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    const doctorId = doctorRows[0].id;

    // 2. Fetch feedbacks for that doctor_id
    const [feedbackRows] = await pool.query(
      `SELECT 
         id,
         patientName AS patient,
         feedback AS message,
         DATE_FORMAT(created_at, '%Y-%m-%d') AS date
       FROM feedback
       WHERE doctor_id = ?
       ORDER BY created_at DESC`,
      [doctorId]
    );

    return NextResponse.json(feedbackRows, { status: 200 });

  } catch (error) {
    console.error('Error fetching feedback:', error);
    return NextResponse.json({ error: 'Failed to fetch feedback' }, { status: 500 });
  }
}
