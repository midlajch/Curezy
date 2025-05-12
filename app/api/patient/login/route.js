import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';

// ✅ Create DB connection
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Muhammed.7',
  database: 'curezy',
});

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Email and password are required' }, { status: 400 });
    }

    const [rows] = await pool.query('SELECT * FROM patient WHERE email = ?', [email]);

    if (rows.length === 0) {
      return NextResponse.json({ message: 'Patient not found' }, { status: 404 });
    }

    const patient = rows[0];

    const isPasswordCorrect = await bcrypt.compare(password, patient.password);
    if (!isPasswordCorrect) {
      return NextResponse.json({ message: 'Incorrect password' }, { status: 401 });
    }

    // ✅ Exclude sensitive data
    delete patient.password;

    return NextResponse.json(patient, { status: 200 });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ message: 'Something went wrong' }, { status: 500 });
  }
}
