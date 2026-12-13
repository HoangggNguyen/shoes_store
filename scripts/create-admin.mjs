#!/usr/bin/env node
import mysql from "mysql2/promise";
import bcryptjs from "bcryptjs";
import dotenv from "dotenv";

dotenv.config();

async function createAdmin() {
  const args = process.argv.slice(2);
  
  if (args.length < 2) {
    console.error("Usage: npm run admin:create -- <email> <password>");
    console.error("Example: npm run admin:create -- admin@shoes.local Admin@12345");
    process.exit(1);
  }
  
  const email = args[0].toLowerCase().trim();
  const password = args[1];
  
  // Validate email
  if (!email.includes("@")) {
    console.error("❌ Invalid email format");
    process.exit(1);
  }
  
  // Validate password (at least 8 chars)
  if (password.length < 8) {
    console.error("❌ Password must be at least 8 characters");
    process.exit(1);
  }
  
  const dbHost = process.env.DB_HOST || "127.0.0.1";
  const dbPort = Number(process.env.DB_PORT || 3307);
  const dbName = process.env.DB_NAME || "shoes_store";
  
  let dbUser = process.env.DB_USER || "shoes";
  let dbPassword = process.env.DB_PASSWORD || "shoespass";
  
  let connection;
  
  try {
    console.log(`📡 Connecting to MySQL at ${dbHost}:${dbPort}...`);
    
    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
      database: dbName,
      charset: "utf8mb4",
      allowPublicKeyRetrieval: true,
    });
    
    console.log("✅ Connected\n");
    
    // Hash password
    console.log("🔐 Hashing password...");
    const passwordHash = await bcryptjs.hash(password, 10);
    
    // Upsert admin user
    console.log(`👤 Creating/updating admin: ${email}`);
    
    const [result] = await connection.query(
      `INSERT INTO admin_users (email, password_hash, name, role, is_active)
       VALUES (?, ?, ?, 'admin', 1)
       ON DUPLICATE KEY UPDATE
         password_hash = VALUES(password_hash),
         is_active = 1`,
      [email, passwordHash, email.split("@")[0]]
    );
    
    if (result.affectedRows > 0) {
      if (result.insertId) {
        console.log(`✅ Admin user created: ${email} (ID: ${result.insertId})`);
      } else {
        console.log(`✅ Admin user updated: ${email}`);
      }
    } else {
      console.log(`⚠️ No changes: admin ${email} already exists`);
    }
    
  } catch (error) {
    // Try as root if shoes user fails
    if (error.code === "ER_ACCESS_DENIED_FOR_USER" && dbUser === process.env.DB_USER) {
      console.log("⚠️ Failed with shoes user, trying root...\n");
      dbUser = "root";
      dbPassword = process.env.DB_ROOT_PASSWORD || "rootpass";
      
      try {
        connection = await mysql.createConnection({
          host: dbHost,
          port: dbPort,
          user: dbUser,
          password: dbPassword,
          database: dbName,
          charset: "utf8mb4",
          allowPublicKeyRetrieval: true,
        });
        
        console.log("✅ Connected as root\n");
        
        // Hash password
        console.log("🔐 Hashing password...");
        const passwordHash = await bcryptjs.hash(password, 10);
        
        // Upsert admin user
        console.log(`👤 Creating/updating admin: ${email}`);
        
        const [result] = await connection.query(
          `INSERT INTO admin_users (email, password_hash, name, role, is_active)
           VALUES (?, ?, ?, 'admin', 1)
           ON DUPLICATE KEY UPDATE
             password_hash = VALUES(password_hash),
             is_active = 1`,
          [email, passwordHash, email.split("@")[0]]
        );
        
        if (result.affectedRows > 0) {
          if (result.insertId) {
            console.log(`✅ Admin user created: ${email} (ID: ${result.insertId})`);
          } else {
            console.log(`✅ Admin user updated: ${email}`);
          }
        } else {
          console.log(`⚠️ No changes: admin ${email} already exists`);
        }
      } catch (retryError) {
        console.error("❌ Failed:", retryError.message);
        process.exit(1);
      }
    } else {
      console.error("❌ Failed:", error.message);
      process.exit(1);
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

createAdmin().catch(error => {
  console.error("❌ Unexpected error:", error);
  process.exit(1);
});
