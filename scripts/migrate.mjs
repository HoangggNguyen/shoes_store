#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

// Load .env
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, "..");

// Strip comment lines and split SQL statements
function splitSQLStatements(sql) {
  const statements = [];
  
  // Remove SQL comments and blank lines, keep statement lines
  const lines = sql.split("\n")
    .map(line => {
      // Strip line comments
      if (line.trim().startsWith("--")) {
        return "";
      }
      return line;
    })
    .join("\n");
  
  // Split by semicolon
  const parts = lines.split(";");
  
  for (const part of parts) {
    const stmt = part.trim();
    // Skip empty statements and standalone USE commands that aren't needed
    if (stmt && !stmt.match(/^\s*USE\s+/i)) {
      statements.push(stmt);
    }
  }
  
  return statements.filter(s => s.length > 0);
}

async function migrate() {
  const dbHost = process.env.DB_HOST || "127.0.0.1";
  const dbPort = Number(process.env.DB_PORT || 3307);
  const dbName = process.env.DB_NAME || "shoes_store";
  
  const migrationsDir = path.join(projectRoot, "db", "migrations");
  
  if (!fs.existsSync(migrationsDir)) {
    console.error("[ERR] Migrations directory not found:", migrationsDir);
    process.exit(1);
  }
  
  // Get all migration files in order
  const files = fs.readdirSync(migrationsDir)
    .filter(f => f.endsWith(".sql"))
    .sort();
  
  if (files.length === 0) {
    console.log("[WARN] No migration files found");
    return;
  }
  
  // Try shoes user first, fallback to root if needed
  const dbConfigs = [
    {
      user: process.env.DB_USER || "shoes",
      password: process.env.DB_PASSWORD || "shoespass"
    },
    {
      user: "root",
      password: process.env.DB_ROOT_PASSWORD || "rootpass"
    }
  ];
  
  let connection;
  let lastError;
  
  for (const config of dbConfigs) {
    try {
      console.log("[INFO] Connecting to MySQL at " + dbHost + ":" + dbPort + " as " + config.user);
      
      connection = await mysql.createConnection({
        host: dbHost,
        port: dbPort,
        user: config.user,
        password: config.password,
        database: dbName,
        charset: "utf8mb4",
        allowPublicKeyRetrieval: true,
        multipleStatements: false,
      });
      
      console.log("[OK] Connected\n");
      break;
    } catch (error) {
      lastError = error;
      if (config.user !== "root") {
        console.log("[WARN] Failed with " + config.user + " user, trying root...\n");
      } else {
        throw error;
      }
    }
  }
  
  if (!connection) {
    console.error("[ERR] Failed to connect to database:", lastError.message);
    process.exit(1);
  }
  
  try {
    for (const file of files) {
      const filePath = path.join(migrationsDir, file);
      console.log("[INFO] Running migration: " + file);
      
      let sql = fs.readFileSync(filePath, "utf-8");
      
      // Split statements manually
      const statements = splitSQLStatements(sql);
      
      for (const stmt of statements) {
        if (!stmt.trim()) continue;
        try {
          await connection.query(stmt);
        } catch (err) {
          // Ignore duplicate column errors
          if (!err.message.includes("Duplicate column")) {
            throw err;
          }
        }
      }
      
      console.log("[OK] Migration " + file + " completed\n");
    }
    
    console.log("[OK] All migrations completed successfully!");
    
  } catch (error) {
    console.error("[ERR] Migration failed:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

migrate().catch(error => {
  console.error("[ERR] Unexpected error:", error);
  process.exit(1);
});
