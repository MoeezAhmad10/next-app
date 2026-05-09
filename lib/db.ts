import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

export async function query(text: string, params?: any[]) {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: result.rowCount });
    return result;
  } catch (error) {
    console.error('Database error:', error);
    throw error;
  }
}

export async function getUser(email: string) {
  const result = await query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );
  return result.rows[0];
}

export async function getUserById(id: number) {
  const result = await query(
    'SELECT id, first_name, last_name, email, phone, company, role, is_verified, created_at FROM users WHERE id = $1',
    [id]
  );
  return result.rows[0];
}

export async function createUser(userData: {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  phone: string;
  company: string;
  role: string;
}) {
  const result = await query(
    `INSERT INTO users (first_name, last_name, email, password_hash, phone, company, role) 
     VALUES ($1, $2, $3, $4, $5, $6, $7) 
     RETURNING id, email, first_name, last_name, company, role, created_at`,
    [
      userData.firstName,
      userData.lastName,
      userData.email,
      userData.passwordHash,
      userData.phone,
      userData.company,
      userData.role,
    ]
  );
  return result.rows[0];
}

export async function updateUser(userId: number, updates: Record<string, any>) {
  const keys = Object.keys(updates);
  const values = Object.values(updates);
  const setClause = keys.map((key, i) => `${key} = $${i + 1}`).join(', ');
  
  const result = await query(
    `UPDATE users SET ${setClause}, updated_at = CURRENT_TIMESTAMP 
     WHERE id = $${keys.length + 1} 
     RETURNING id, first_name, last_name, email, phone, company, role, created_at`,
    [...values, userId]
  );
  return result.rows[0];
}

export async function closePool() {
  await pool.end();
}
