import { NextResponse } from 'next/server';
import { query } from '../../../../lib/db';

// GET: Fetch Appointments
export async function GET(req) {
  try {
    const doctorId = req.headers.get('doctorid');
    if (!doctorId) {
      return NextResponse.json({ error: 'Doctor ID is required' }, { status: 400 });
    }

    // Cancel past pending appointments (no need to parse the datetime if it's stored as DATETIME)
    const cancelPendingAppointmentsQuery = `
      UPDATE appointments
      SET status = 'Cancelled'
      WHERE doctor_id = ? AND status = 'pending'
      AND appointment_date < NOW();
    `;
    await query(cancelPendingAppointmentsQuery, [doctorId]);

    const upcomingAppointmentsQuery = `
      SELECT a.id, a.appointment_date AS date, a.status, p.fullName AS patientName
      FROM appointments a
      JOIN patient p ON a.patient_id = p.id
      WHERE a.doctor_id = ?
      AND appointment_date >= NOW()
      ORDER BY appointment_date ASC;
    `;
    const upcomingAppointments = await query(upcomingAppointmentsQuery, [doctorId]);

    const pastAppointmentsQuery = `
      SELECT a.id, a.appointment_date AS date, a.status, p.fullName AS patientName
      FROM appointments a
      JOIN patient p ON a.patient_id = p.id
      WHERE a.doctor_id = ?
      AND appointment_date < NOW()
      ORDER BY appointment_date DESC;
    `;  
    const pastAppointments = await query(pastAppointmentsQuery, [doctorId]);

    return NextResponse.json({ upcomingAppointments, pastAppointments });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
  }
}

// PUT: Update Appointment Status
export async function PUT(req) {
  try { 
    const body = await req.json();
    const { appointmentId, status } = body;

    if (!appointmentId || !status) {
      return NextResponse.json({ error: 'Appointment ID and status are required' }, { status: 400 });
    }
    console.log(status, appointmentId);
    const updateQuery = `UPDATE appointments SET status = ? WHERE id = ?`;
    await query(updateQuery, [status.toLowerCase(), appointmentId]);

    return NextResponse.json({ success: true, message: 'Appointment status updated' });
  } catch (error) {
    console.error('Error updating appointment:', error);
    return NextResponse.json({ error: 'Failed to update appointment' }, { status: 500 });
  }
}
