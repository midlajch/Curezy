import mysql from 'mysql2';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Muhammed.7',
  database: 'curezy',
};

const conn = mysql.createConnection(dbConfig);

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { id } = req.query;
    
    try {
      const [rows] = await conn.execute('SELECT * FROM doctor WHERE id = ?', [id]);
      
      if (rows.length === 0) {
        return res.status(404).json({ message: 'Doctor not found' });
      }

      const doctor = rows[0];
      res.status(200).json(doctor);
    } catch (err) {
      console.error('Error fetching doctor profile:', err);
      res.status(500).json({ message: 'Server error' });
    }
  }

  if (req.method === 'PUT') {
    const { id, ...updateData } = req.body;

    try {
      const [result] = await conn.execute(
        'UPDATE doctor SET ? WHERE id = ?',
        [updateData, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Doctor not found' });
      }

      res.status(200).json({ message: 'Profile updated successfully' });
    } catch (err) {
      console.error('Error updating doctor profile:', err);
      res.status(500).json({ message: 'Server error' });
    }
  }
}
