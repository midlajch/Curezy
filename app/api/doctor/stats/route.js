import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

// Helper to get last 7 days as 'YYYY-MM-DD'
function getLast7Days() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(date.toISOString().split("T")[0]);  // Format date as 'YYYY-MM-DD'
  }
  return days;
}

export async function POST(req) {
  const { email } = await req.json();

  try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "Muhammed.7",
      database: "curezy",
    });

    // Fetch doctor ID using email
    const [doctorRows] = await connection.execute(
      "SELECT id FROM doctor WHERE email = ?",
      [email]
    );

    if (doctorRows.length === 0) {
      return NextResponse.json({ error: "Doctor not found" }, { status: 404 });
    }

    const doctorId = doctorRows[0].id;

    // Stats Query
    const [stats] = await connection.execute(`
      SELECT 
        COUNT(*) AS total,
        SUM(status = 'pending') AS pending,
        SUM(status = 'completed') AS completed,
        SUM(status = 'cancelled') AS cancelled
      FROM appointments
      WHERE doctor_id = ?
    `, [doctorId]);

    // Fetch appointment trend (last 7 days)
    const last7Days = getLast7Days();  // Use the helper to get the last 7 days

    const [rawTrend] = await connection.execute(`
      SELECT 
        DATE(appointment_date) AS date, 
        COUNT(*) AS appointments
      FROM appointments
      WHERE doctor_id = ? AND appointment_date >= CURDATE() - INTERVAL 7 DAY
      GROUP BY DATE(appointment_date)
      ORDER BY date ASC
    `, [doctorId]);

    // Debug: Check the raw trend data
    console.log("Raw Trend Data:", rawTrend);

    // Normalize raw data to 'YYYY-MM-DD' format
    const trendMap = Object.fromEntries(
      rawTrend.map(row => [
        new Date(row.date).toISOString().split("T")[0], // Normalize the date
        row.appointments,
      ])
    );

    // Debug: Check the trend map to see if it's being populated correctly
    console.log("Trend Map:", trendMap);

    // Map last7Days to the trendMap (to fill with 0 if no data for a day)
    const appointmentsTrend = last7Days.map(date => ({
      date,
      appointments: trendMap[date] || 0,  // Default to 0 if no appointments for that day
    }));

    // Debug: Check the final appointments trend before returning
    console.log("Appointments Trend:", appointmentsTrend);

    await connection.end();

    return NextResponse.json({ stats: stats[0], appointmentsTrend });

  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
