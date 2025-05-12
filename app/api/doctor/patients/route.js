import { NextResponse } from 'next/server';
import { query } from '../../../../lib/db';

export async function GET(req) {
  try {
    const doctorId = req.headers.get('doctorid');
    if (!doctorId) {
      return NextResponse.json({ error: 'Doctor ID is required' }, { status: 400 });
    }

    const sql = `
      SELECT DISTINCT p.id, p.fullName AS name, p.age, p.phone AS contact, p.email
      FROM patient p
      INNER JOIN appointments a ON p.id = a.patient_id
      WHERE a.doctor_id = ?;
    `;

    const results = await query(sql, [doctorId]);

    return NextResponse.json({ patients: results });
  } catch (error) {
    console.error('Error fetching patients:', error);
    return NextResponse.json({ error: 'Failed to fetch patients' }, { status: 500 });
  }
}
