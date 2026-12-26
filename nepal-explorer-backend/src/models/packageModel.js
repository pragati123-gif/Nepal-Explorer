import pool from "../config/db.js";

export async function createPackageTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS packages (
      id SERIAL PRIMARY KEY,
      code VARCHAR(20) UNIQUE NOT NULL,
      title VARCHAR(150) NOT NULL,
      destination VARCHAR(100) NOT NULL,
      days INTEGER NOT NULL CHECK (days BETWEEN 1 AND 30),
      price INTEGER NOT NULL CHECK (price > 0),
      itinerary_path TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      package_id INTEGER NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, package_id)
    )
  `);
}

export async function seedPackages() {
  const result = await pool.query("SELECT COUNT(*)::int AS count FROM packages");
  if (result.rows[0].count === 0) {
    await pool.query(
      `INSERT INTO packages (code, title, destination, days, price)
       VALUES ($1, $2, $3, $4, $5),
              ($6, $7, $8, $9, $10),
              ($11, $12, $13, $14, $15),
              ($16, $17, $18, $19, $20)`,
      [
        "EBC14",
        "Everest Base Camp Trek",
        "Everest Region",
        14,
        1200,
        "PKR03",
        "Pokhara Getaway",
        "Pokhara",
        3,
        150,
        "KTM04",
        "Kathmandu Heritage Tour",
        "Kathmandu",
        4,
        200,
        "CTW03",
        "Chitwan Jungle Safari",
        "Chitwan",
        3,
        180,
      ],
    );
  }
}

export async function findAll(userId) {
  const result = await pool.query(
    `SELECT p.id, p.code, p.title, p.destination, p.days, p.price, p.created_at,
      (p.itinerary_path IS NOT NULL) AS has_itinerary,
      COUNT(b.id)::int AS booked_count,
      COALESCE(BOOL_OR(b.user_id = $1), false) AS booked
     FROM packages p
     LEFT JOIN bookings b ON b.package_id = p.id
     GROUP BY p.id
     ORDER BY p.id`,
    [userId],
  );
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query("SELECT * FROM packages WHERE id = $1", [id]);
  return result.rows[0];
}

export async function create(code, title, destination, days, price) {
  const result = await pool.query(
    `INSERT INTO packages (code, title, destination, days, price)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [code, title, destination, days, price],
  );
  return result.rows[0];
}

export async function update(id, code, title, destination, days, price) {
  const result = await pool.query(
    `UPDATE packages
     SET code = $1, title = $2, destination = $3, days = $4, price = $5
     WHERE id = $6
     RETURNING *`,
    [code, title, destination, days, price, id],
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM packages WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0];
}

export async function setItinerary(id, itineraryPath) {
  const result = await pool.query(
    "UPDATE packages SET itinerary_path = $1 WHERE id = $2 RETURNING *",
    [itineraryPath, id],
  );
  return result.rows[0];
}

export async function book(userId, packageId) {
  const result = await pool.query(
    "INSERT INTO bookings (user_id, package_id) VALUES ($1, $2) RETURNING *",
    [userId, packageId],
  );
  return result.rows[0];
}

export async function cancelBooking(userId, packageId) {
  const result = await pool.query(
    "DELETE FROM bookings WHERE user_id = $1 AND package_id = $2 RETURNING *",
    [userId, packageId],
  );
  return result.rows[0];
}

export async function isBooked(userId, packageId) {
  const result = await pool.query(
    "SELECT 1 FROM bookings WHERE user_id = $1 AND package_id = $2",
    [userId, packageId],
  );
  return result.rowCount > 0;
}

export async function listBookedUsers(packageId) {
  const result = await pool.query(
    `SELECT u.id, u.name, u.email, u.avatar_path, b.created_at AS booked_at
     FROM bookings b
     JOIN users u ON u.id = b.user_id
     WHERE b.package_id = $1
     ORDER BY b.created_at`,
    [packageId],
  );
  return result.rows;
}
