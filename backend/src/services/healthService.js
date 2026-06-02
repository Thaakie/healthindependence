import pool from "../db/pool.js";

const normalizeRecord = (row) => ({
  id: row.id,
  user_id: row.user_id,
  blood_pressure: row.blood_pressure,
  weight: Number(row.weight),
  heart_rate: row.heart_rate,
  water_intake: Number(row.water_intake),
  daily_activity: row.daily_activity,
  created_at: row.created_at,
});

export const getLatestSummary = async (userId) => {
  const { rows } = await pool.query(
    `
      SELECT id, user_id, blood_pressure, weight, heart_rate, water_intake, daily_activity, created_at
      FROM health_records
      WHERE user_id = $1
      ORDER BY created_at DESC, id DESC
      LIMIT 1
    `,
    [userId]
  );

  return rows[0] ? normalizeRecord(rows[0]) : null;
};

export const createRecord = async (payload) => {
  const { rows } = await pool.query(
    `
      INSERT INTO health_records (
        user_id,
        blood_pressure,
        weight,
        heart_rate,
        water_intake,
        daily_activity
      )
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id, user_id, blood_pressure, weight, heart_rate, water_intake, daily_activity, created_at
    `,
    [
      payload.user_id,
      payload.blood_pressure,
      payload.weight,
      payload.heart_rate,
      payload.water_intake,
      payload.daily_activity,
    ]
  );

  return normalizeRecord(rows[0]);
};

export const getAllRecords = async (userId) => {
  const values = [];
  let filterSql = "";

  if (userId) {
    values.push(userId);
    filterSql = "WHERE user_id = $1";
  }

  const { rows } = await pool.query(
    `
      SELECT id, user_id, blood_pressure, weight, heart_rate, water_intake, daily_activity, created_at
      FROM health_records
      ${filterSql}
      ORDER BY created_at DESC, id DESC
    `,
    values
  );

  return rows.map(normalizeRecord);
};

export const getChartData = async (userId, period) => {
  if (period === "weekly") {
    const { rows } = await pool.query(
      `
        SELECT
          TO_CHAR(DATE_TRUNC('week', created_at), 'DD Mon YYYY') AS label,
          ROUND(AVG(weight), 2) AS weight,
          ROUND(AVG(heart_rate), 0) AS heart_rate,
          ROUND(AVG(water_intake), 2) AS water_intake,
          MIN(created_at) AS created_at
        FROM health_records
        WHERE user_id = $1
        GROUP BY DATE_TRUNC('week', created_at)
        ORDER BY MIN(created_at) ASC
      `,
      [userId]
    );

    return rows.map((row) => ({
      label: row.label,
      weight: Number(row.weight),
      heart_rate: Number(row.heart_rate),
      water_intake: Number(row.water_intake),
      created_at: row.created_at,
    }));
  }

  const { rows } = await pool.query(
    `
      SELECT
        TO_CHAR(created_at, 'DD Mon HH24:MI') AS label,
        ROUND(weight, 2) AS weight,
        heart_rate,
        ROUND(water_intake, 2) AS water_intake,
        created_at
      FROM health_records
      WHERE user_id = $1
      ORDER BY created_at ASC, id ASC
    `,
    [userId]
  );

  return rows.map((row) => ({
    label: row.label,
    weight: Number(row.weight),
    heart_rate: row.heart_rate,
    water_intake: Number(row.water_intake),
    created_at: row.created_at,
  }));
};
