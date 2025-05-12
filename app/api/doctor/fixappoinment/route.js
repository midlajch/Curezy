// app/api/doctor/fixappoinments/route.js
import { NextResponse } from 'next/server';
import { query } from '../../../../lib/db';

export async function POST(req) {
  try {
    const { doctorId, patientId, appointmentDate } = await req.json();

    if (!doctorId || !patientId || !appointmentDate) {
      return NextResponse.json({ error: 'Missing data' }, { status: 400 });
    }
    console.log(appointmentDate);
    const insertSql = `
      INSERT INTO appointments (doctor_id, patient_id, appointment_date)
      VALUES (?, ?, ?)
    `;

    await query(insertSql, [doctorId, patientId, appointmentDate]);

    return NextResponse.json({ message: 'Appointment booked successfully' });
  } catch (error) {
    console.error('Error fixing appointment:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
