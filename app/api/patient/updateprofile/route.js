import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Muhammed.7',
  database: 'curezy',
};

export async function POST(req) {
  const data = await req.json();

  const {
    id,
    fullName,
    phone,
    age,
    email,
    address,
    gender,
    emergencyContactName,
    emergencyContactPhone,
    insuranceProvider,
    insurancePolicyNumber,
    allergies,
    medications,
    bloodGroup,
    country,
  } = data;

  try {
    const conn = await mysql.createConnection(dbConfig);
    const [result] = await conn.execute(
      `UPDATE patient SET fullName=?, phone=?, age=?, email=?, address=?, gender=?, emergencyContactName=?, emergencyContactPhone=?, 
       insuranceProvider=?, insurancePolicyNumber=?, allergies=?, medications=?, bloodGroup=?, country=? WHERE id=?`,
      [
        fullName,
        phone,
        age,
        email,
        address,
        gender,
        emergencyContactName,
        emergencyContactPhone,
        insuranceProvider,
        insurancePolicyNumber,
        allergies,
        medications,
        bloodGroup,
        country,
        id,
      ]
    );
    await conn.end();

    return NextResponse.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Failed to update profile' }, { status: 500 });
  }
}
