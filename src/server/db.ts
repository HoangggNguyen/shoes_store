import mysql, { type Pool } from "mysql2/promise";

const globalForDb = globalThis as unknown as { __pool?: Pool };

export function getPool(): Pool {
  if (!globalForDb.__pool) {
    globalForDb.__pool = mysql.createPool({
      host: process.env.DB_HOST ?? "127.0.0.1",
      port: Number(process.env.DB_PORT ?? 3307),
      user: process.env.DB_USER ?? "shoes",
      password: process.env.DB_PASSWORD ?? "shoespass",
      database: process.env.DB_NAME ?? "shoes_store",
      charset: "utf8mb4",
      waitForConnections: true,
      connectionLimit: 10,
      decimalNumbers: true,
      timezone: "Z",
      dateStrings: ["DATE"],
      // Local Docker MySQL only; use TLS in production.
      allowPublicKeyRetrieval: process.env.DB_ALLOW_PUBLIC_KEY === "true",
    });
  }
  return globalForDb.__pool;
}
