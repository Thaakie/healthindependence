import pool from "../db/pool.js";

export const login = async ({ email, password }) => {
  const { rows } = await pool.query(
    `
      SELECT id, name, email
      FROM users
      WHERE email = $1 AND password = $2
      LIMIT 1
    `,
    [email, password]
  );

  return rows[0] || null;
};
