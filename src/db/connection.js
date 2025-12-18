import oracledb from "oracledb";
import dotenv from "dotenv";
dotenv.config();

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

let pool;

export async function initPool() {
  try {
    pool = await oracledb.createPool({
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      connectString: process.env.DB_CONNECT,
      poolMin: 1,
      poolMax: 5,
      poolIncrement: 1
    });
    console.log("Oracle connection pool started");
  } catch (err) {
    console.error("Failed to initialize Oracle pool:", err);
    throw err;
  }
}

export async function execute(sql, binds = {}, options = {}) {
  let connection;
  options.autoCommit = options.autoCommit ?? true;

  try {
    if (!pool) throw new Error("Pool not initialized");
    connection = await pool.getConnection();
    const result = await connection.execute(sql, binds, options);
    return result;
  } catch (err) {
    console.error("DB Execute Error:", err);
    throw err;
  } finally {
    if (connection) {
      await connection.close();
    }
  }
}

export async function getRawConnection() {
  if (!pool) throw new Error("Pool not initialized");
  return await pool.getConnection();
}
