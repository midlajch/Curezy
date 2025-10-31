import { conn } from '@/app/api/Database/connect';
import { NextResponse } from 'next/server';

export async function GET(req) {
    try {
      const patientId = req.nextUrl.searchParams.get('patient_id');
      if (!patientId) {
        return NextResponse.json({ error: 'Patient ID is required' }, { status: 400 });
      }
  
      const query = `
        SELECT 
          a.id, a.appointment_date, a.status, a.doctor_id,
          d.fullName AS doctor_name, d.specialization, d.address, d.email AS doctor_email, d.profileImage as profile_image
        FROM appointments a
        JOIN doctor d ON a.doctor_id = d.id
        WHERE a.patient_id = ?`; 
  
        const [rows] = await conn.execute(query, [patientId]);
        return NextResponse.json({ pastAppointments: rows });
        
    } catch (error) {
      console.error('Database fetch error:', error);
      return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
    }
  }
  