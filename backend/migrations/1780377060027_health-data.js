/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.sql(`
    INSERT INTO users (id, name, email, password, created_at)
    VALUES (1, 'John Doe', 'user@mail.com', 'password', CURRENT_TIMESTAMP - INTERVAL '30 days')
    ON CONFLICT (email) DO NOTHING;

    SELECT setval(
      pg_get_serial_sequence('users', 'id'),
      GREATEST((SELECT COALESCE(MAX(id), 1) FROM users), 1),
      true
    );

    INSERT INTO health_records (user_id, blood_pressure, weight, heart_rate, water_intake, daily_activity, created_at)
    VALUES
      (1, '121/81', 67.80, 78, 2.10, 'Jalan pagi 20 menit', CURRENT_TIMESTAMP - INTERVAL '19 days'),
      (1, '120/80', 67.60, 76, 2.30, 'Yoga ringan', CURRENT_TIMESTAMP - INTERVAL '18 days'),
      (1, '119/79', 67.50, 74, 2.40, 'Jogging 30 menit', CURRENT_TIMESTAMP - INTERVAL '17 days'),
      (1, '122/82', 67.40, 79, 2.20, 'Kerja dari rumah dan stretching', CURRENT_TIMESTAMP - INTERVAL '16 days'),
      (1, '118/78', 67.20, 73, 2.60, 'Bersepeda santai', CURRENT_TIMESTAMP - INTERVAL '15 days'),
      (1, '117/77', 67.10, 72, 2.70, 'Latihan beban ringan', CURRENT_TIMESTAMP - INTERVAL '14 days'),
      (1, '120/79', 66.90, 75, 2.50, 'Jogging 25 menit', CURRENT_TIMESTAMP - INTERVAL '13 days'),
      (1, '121/80', 66.80, 76, 2.40, 'Pilates 40 menit', CURRENT_TIMESTAMP - INTERVAL '12 days'),
      (1, '119/78', 66.70, 74, 2.80, 'Jalan cepat 35 menit', CURRENT_TIMESTAMP - INTERVAL '11 days'),
      (1, '118/77', 66.60, 73, 2.90, 'Istirahat aktif di rumah', CURRENT_TIMESTAMP - INTERVAL '10 days'),
      (1, '120/80', 66.40, 75, 2.50, 'Renang 20 menit', CURRENT_TIMESTAMP - INTERVAL '9 days'),
      (1, '122/81', 66.30, 77, 2.30, 'Bekerja dan stretching', CURRENT_TIMESTAMP - INTERVAL '8 days'),
      (1, '121/80', 66.20, 76, 2.60, 'Jogging sore 30 menit', CURRENT_TIMESTAMP - INTERVAL '7 days'),
      (1, '119/79', 66.10, 74, 2.70, 'Naik tangga dan jalan kaki', CURRENT_TIMESTAMP - INTERVAL '6 days'),
      (1, '118/78', 65.90, 72, 2.80, 'Latihan core 20 menit', CURRENT_TIMESTAMP - INTERVAL '5 days'),
      (1, '120/80', 65.80, 75, 2.50, 'Yoga dan meditasi', CURRENT_TIMESTAMP - INTERVAL '4 days'),
      (1, '121/81', 65.70, 76, 2.40, 'Jogging 30 menit', CURRENT_TIMESTAMP - INTERVAL '3 days'),
      (1, '119/79', 65.60, 74, 2.90, 'Bersepeda ringan', CURRENT_TIMESTAMP - INTERVAL '2 days'),
      (1, '118/78', 65.50, 73, 3.00, 'Latihan mobility 15 menit', CURRENT_TIMESTAMP - INTERVAL '1 day'),
      (1, '120/79', 65.40, 72, 3.10, 'Jalan pagi dan peregangan', CURRENT_TIMESTAMP)
    ON CONFLICT DO NOTHING;
  `);
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.sql(`
    DELETE FROM health_records WHERE user_id = 1;
    DELETE FROM users WHERE id = 1;
  `);
};
