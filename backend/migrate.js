import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { runner } from "node-pg-migrate";

dotenv.config({ path: fileURLToPath(new URL("./.env", import.meta.url)) });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const args = process.argv.slice(2);
const [command = "up", value] = args;
const migrationsDir = path.join(__dirname, "migrations");

const databaseConfig = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "postgres",
};

const parseValue = (input) => {
  if (!input) {
    return {};
  }

  const numeric = Number(input);
  return Number.isFinite(numeric) ? { count: numeric } : { file: input };
};

const runCreate = () => {
  const cliPath = path.join(__dirname, "node_modules", "node-pg-migrate", "bin", "node-pg-migrate.js");
  const result = spawnSync(process.execPath, [cliPath, "create", ...args.slice(1), "-m", "migrations"], {
    cwd: __dirname,
    stdio: "inherit",
  });

  process.exit(result.status ?? 1);
};

const runMigrations = async (direction, options = {}) => {
  await runner({
    databaseUrl: databaseConfig,
    dir: migrationsDir,
    direction,
    migrationsTable: "pgmigrations",
    checkOrder: true,
    verbose: true,
    singleTransaction: true,
    ...options,
  });
};

if (command === "create") {
  runCreate();
} else if (command === "redo") {
  const options = parseValue(value);
  await runMigrations("down", { count: options.count || 1 });
  await runMigrations("up", { count: options.count || 1 });
} else if (command === "up" || command === "down") {
  await runMigrations(command, parseValue(value));
} else {
  console.error(`Unknown migrate command: ${command}`);
  process.exit(1);
}
