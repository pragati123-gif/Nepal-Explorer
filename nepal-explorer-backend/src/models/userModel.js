import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'user'
CHECK (role IN ('admin', 'user')),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query(
    "ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT",
  );
}

const PUBLIC_COLUMNS = "id, name, email, role, avatar_path, created_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser(name, email, passwordHash, avatarPath = null) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, avatar_path)
VALUES ($1, $2, $3, $4)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, avatarPath],
  );
  return result.rows[0];
}

export async function upsertAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
VALUES ($1, $2, $3, 'admin')
ON CONFLICT (email) DO UPDATE SET role = 'admin'`,
    [name, email, passwordHash],
  );
}

export async function findAllUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users ORDER BY id`,
  );
  return result.rows;
}

export async function updateRole(id, role) {
  const result = await pool.query(
    `UPDATE users SET role = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [role, id],
  );
  return result.rows[0];
}

export async function setAvatar(id, avatarPath) {
  const result = await pool.query(
    `UPDATE users SET avatar_path = $1 WHERE id = $2 RETURNING ${PUBLIC_COLUMNS}`,
    [avatarPath, id],
  );
  return result.rows[0];
}

export async function updateProfile(id, name, email, passwordHash = null) {
  if (passwordHash) {
    const result = await pool.query(
      `UPDATE users SET name = $1, email = $2, password_hash = $3
       WHERE id = $4 RETURNING ${PUBLIC_COLUMNS}`,
      [name, email, passwordHash, id],
    );
    return result.rows[0];
  }
  const result = await pool.query(
    `UPDATE users SET name = $1, email = $2
     WHERE id = $3 RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, id],
  );
  return result.rows[0];
}

export async function adminCreateUser(
  name,
  email,
  passwordHash,
  role,
  avatarPath = null,
) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, avatar_path)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role, avatarPath],
  );
  return result.rows[0];
}

export async function adminUpdateUser(
  id,
  { name, email, role, passwordHash = null, avatarPath },
) {
  const fields = ["name = $1", "email = $2", "role = $3"];
  const values = [name, email, role];

  if (passwordHash) {
    values.push(passwordHash);
    fields.push(`password_hash = $${values.length}`);
  }
  if (avatarPath !== undefined) {
    values.push(avatarPath);
    fields.push(`avatar_path = $${values.length}`);
  }

  values.push(id);
  const result = await pool.query(
    `UPDATE users SET ${fields.join(", ")} WHERE id = $${values.length} RETURNING ${PUBLIC_COLUMNS}`,
    values,
  );
  return result.rows[0];
}

export async function deleteUserById(id) {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id],
  );
  return result.rows[0];
}

export async function countAdmins() {
  const result = await pool.query(
    "SELECT COUNT(*)::int AS count FROM users WHERE role = 'admin'",
  );
  return result.rows[0].count;
}
