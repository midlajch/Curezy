import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
};

export async function POST(req) {
  try {
    const body = await req.json();
    const { appointment_id, feedback, patientName, doctor_id } = body;

    if (!appointment_id || !feedback || feedback.trim() === '') {
      return NextResponse.json({ error: 'Appointment ID and feedback are required.' }, { status: 400 });
    }

    const connection = await mysql.createConnection(dbConfig);

    // Optional: Check if feedback already exists
    const [existing] = await connection.execute(
      'SELECT id FROM feedback WHERE appointment_id = ?',
      [appointment_id]
    );

    if (existing.length > 0) {
      await connection.end();
      return NextResponse.json({ error: 'Feedback already submitted for this appointment.' }, { status: 409 });
    }

    const [result] = await connection.execute(
      'INSERT INTO feedback (appointment_id, doctor_id, patientName, feedback) VALUES (?, ?, ?, ?)',
      [appointment_id, doctor_id, patientName, feedback]
    );

    await connection.end();

    return NextResponse.json({
      message: 'Feedback submitted successfully.',
      feedbackId: result.insertId,
    });
  } catch (error) {
    console.error('Error submitting feedback:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
