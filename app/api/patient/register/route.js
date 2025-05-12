import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';

const dbConfig = {
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
};

async function connectToDatabase() {
  const connection = await mysql.createConnection(dbConfig);
  return connection;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phone,
      password,
      age,
      gender,
      emergencyContactName,
      emergencyContactPhone,
      insuranceProvider,
      insurancePolicyNumber,
      allergies,
      medications,
      bloodGroup,
      country,
      profileImage, // base64 string
    } = body;

    // Basic validation
    if (!fullName || !email || !phone || !password || !age || !gender || !emergencyContactName || !emergencyContactPhone || !bloodGroup || !country) {
      return NextResponse.json({ error: 'All required fields must be filled.' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email format.' }, { status: 400 });
    }

    const connection = await connectToDatabase();

    // Check if the email already exists
    const [existing] = await connection.execute(
      'SELECT email FROM patient WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return NextResponse.json({ error: 'Email already exists.' }, { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert patient record
    await connection.execute(
      `INSERT INTO patient 
      (fullName, email, phone, password, age, gender, emergencyContactName, emergencyContactPhone, insuranceProvider, insurancePolicyNumber, allergies, medications, bloodGroup, country, profileImage) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        fullName,
        email,
        phone,
        hashedPassword,
        age,
        gender,
        emergencyContactName,
        emergencyContactPhone,
        insuranceProvider || '',
        insurancePolicyNumber || '',
        allergies || '',
        medications || '',
        bloodGroup,
        country,
        profileImage || '', // Store base64 image string (optional)
      ]
    );

    await connection.end();

    return NextResponse.json({ message: 'Patient registered successfully.' }, { status: 201 });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
