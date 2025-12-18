import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import { initPool } from "./src/db/connection.js";
import queriesRouter from "./src/routes/queries.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", queriesRouter);

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await initPool();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Error initializing server:", err);
  }
})();
