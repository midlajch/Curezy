import mysql from 'mysql2/promise';

// Create a connection pool (better than single connection for production)
export const conn = await mysql.createPool({
  host: process.env.MYSQL_HOST ,    // Your database host
  user: process.env.MYSQL_USER  ,          // Your MySQL username
  password: process.env.MYSQL_PASSWORD ,      // Your MySQL password
  database: process.env.MYSQL_DATABASE  ,    // Your database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
