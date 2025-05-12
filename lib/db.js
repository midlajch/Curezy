// lib/db.js
import mysql from 'mysql2/promise';

// Create a database connection pool (adjust with your database credentials)
const pool = mysql.createPool({
  host: 'localhost',       // Database host
  user: 'root',            // Database user
  password: 'Muhammed.7',    // Database password
  database: 'curezy',      // Database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Function to run a query on the database
export const query = async (sql, values) => {
  const [results] = await pool.execute(sql, values);
  return results;
};
