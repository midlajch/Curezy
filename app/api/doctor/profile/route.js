import mysql from 'mysql2/promise';

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'Muhammed.7',
  database: 'curezy',
}; 

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return new Response(JSON.stringify({ message: 'Doctor ID is required' }), {
      status: 400,
    });
  }

  try {
    const conn = await mysql.createConnection(dbConfig);
    const [rows] = await conn.execute('SELECT * FROM doctor WHERE id = ?', [id]);
    await conn.end();

    if (rows.length === 0) {
      return new Response(JSON.stringify({ message: 'Doctor not found' }), {
        status: 404,
      });
    }

    return new Response(JSON.stringify(rows[0]), {
      status: 200,
    });
  } catch (error) {
    console.error('GET doctor error:', error);
    return new Response(JSON.stringify({ message: 'Server error' }), {
      status: 500,
    });
  }
}

export async function PUT(req) {
  const body = await req.json();
  const { id, ...updateData } = body;

  if (!id) {
    return new Response(JSON.stringify({ message: 'Doctor ID is required' }), {
      status: 400,
    });
  }

  try {
    const conn = await mysql.createConnection(dbConfig);

    const updateFields = Object.keys(updateData)
      .map((key) => `${key} = ?`)
      .join(', ');

    const values = Object.values(updateData);
    values.push(id);

    const [result] = await conn.execute(
      `UPDATE doctor SET ${updateFields} WHERE id = ?`,
      values
    );

    await conn.end();

    if (result.affectedRows === 0) {
      return new Response(JSON.stringify({ message: 'Doctor not found' }), {
        status: 404,
      });
    }

    return new Response(JSON.stringify({ message: 'Profile updated successfully' }), {
      status: 200,
    });
  } catch (error) {
    console.error('PUT doctor error:', error);
    return new Response(JSON.stringify({ message: 'Server error' }), {
      status: 500,
    });
  }
}
