// app/api/doctor/fetchone/route.js
import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

export async function POST(req) {
  const { id } = await req.json();

  if (!id) {
    return NextResponse.json({ error: 'Missing doctor ID' }, { status: 400 });
  }

  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Muhammed.7',
    database: 'curezy'
  });

  try {
    const [rows] = await connection.execute(
          `SELECT
        d.id,
        d.fullName AS name,
        d.email,
        d.specialization,
        d.profileImage,
        d.qualification AS degree,
        d.workExperience AS experience,
        d.certificateProof,
        'Experienced doctor with a strong focus on patient care.' AS about,
        500 AS fee,
        t.daysAvailable,
        t.timeAvailable
    FROM
        doctor d
    LEFT JOIN
        timings t ON d.id = t.doctor_id
    WHERE
        d.id = ?;`,
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: 'Doctor not found' }, { status: 404 });
    }

    return NextResponse.json(rows[0]);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  } finally {
    connection.end();
  }
}
