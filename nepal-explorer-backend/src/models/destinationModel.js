import pool from "../config/db.js";
import { destinations as seedData } from "../data/destinationData.js";

export async function createDestinationsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS destinations (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      category VARCHAR(50) NOT NULL,
      region VARCHAR(100) NOT NULL DEFAULT '',
      price INTEGER NOT NULL CHECK (price > 0),
      description TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS destinations_name_unique
    ON destinations (LOWER(name))
  `);
}

export async function seedDestinations() {
  const result = await pool.query(
    "SELECT COUNT(*)::int AS count FROM destinations",
  );
  if (result.rows[0].count === 0) {
    for (const d of seedData) {
      await pool.query(
        `INSERT INTO destinations (name, category, region, price, description)
         VALUES ($1, $2, $3, $4, $5)`,
        [d.name, d.category, d.region, d.price, d.description],
      );
    }
  }
}

export async function findAll({ category, search } = {}) {
  const conditions = [];
  const values = [];

  if (
    typeof category === "string" &&
    category.trim() &&
    category.trim().toLowerCase() !== "all"
  ) {
    values.push(category.trim().toLowerCase());
    conditions.push(`LOWER(category) = $${values.length}`);
  }

  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    const idx = values.length;
    conditions.push(
      `(LOWER(name) LIKE $${idx} OR LOWER(region) LIKE $${idx} OR LOWER(description) LIKE $${idx})`,
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT * FROM destinations ${where} ORDER BY id`,
    values,
  );
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query(
    "SELECT * FROM destinations WHERE id = $1",
    [id],
  );
  return result.rows[0];
}

export async function create({ name, category, region = "", price, description = "" }) {
  const result = await pool.query(
    `INSERT INTO destinations (name, category, region, price, description)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [name, category, region, price, description],
  );
  return result.rows[0];
}

export async function update(id, { name, category, region = "", price, description = "" }) {
  const result = await pool.query(
    `UPDATE destinations
     SET name = $1, category = $2, region = $3, price = $4, description = $5
     WHERE id = $6
     RETURNING *`,
    [name, category, region, price, description, id],
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM destinations WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0];
}
