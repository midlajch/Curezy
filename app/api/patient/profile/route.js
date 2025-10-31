import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Muhammed.7',
  database: 'curezy',
};
 
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('patient_id'); // 👈 updated here
  console.log('Route ID  : ', id);
  const conn = await mysql.createConnection(dbConfig);
  const [rows] = await conn.execute('SELECT * FROM patient WHERE id = ?', [id]);
  await conn.end();

  if (rows.length === 0) {
    return NextResponse.json({ message: 'Patient not found' }, { status: 404 });
  }

  return NextResponse.json(rows[0]);
}
