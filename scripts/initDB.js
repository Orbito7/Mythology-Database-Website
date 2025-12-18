import dotenv from "dotenv";
dotenv.config();

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { initPool, getRawConnection } from "../src/db/connection.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function execFileAsStatements(conn, filePath) {
  const sqlText = fs.readFileSync(filePath, "utf-8");

  const statements = sqlText
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    const preview = stmt.substring(0, 80).replace(/\s+/g, " ");
    console.log(`Running [${i + 1}/${statements.length}]:`, preview, "...");
    await conn.execute(stmt);
  }
}

async function runInit() {
  try {
    console.log("Initializing Oracle database");

    await initPool();
    const conn = await getRawConnection();

    const dropPath = path.join(__dirname, "../sql/drop.sql");
    const schemaPath = path.join(__dirname, "../sql/create.sql");
    const dataPath = path.join(__dirname, "../sql/insert.sql");

    // DROP
    console.log("Running drop.sql");
    const dropScript = fs.readFileSync(dropPath, "utf-8").trim();
    if (dropScript.length > 0) {
      console.log("Running: PL/SQL DROP block...");
      await conn.execute(dropScript);
    }

    // CREATE
    console.log("Running create.sql");
    await execFileAsStatements(conn, schemaPath);

    // INSERT
    console.log("Running insert.sql");
    await execFileAsStatements(conn, dataPath);

    await conn.commit();
    console.log("Database initialized successfully!");

    await conn.close();
    process.exit(0);
  } catch (err) {
    console.error("INIT DB ERROR:", err);
    process.exit(1);
  }
}

runInit();
