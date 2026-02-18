const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json());

const ensureUsersSchema = async () => {
  await pool.query(`
    ALTER TABLE users
    ADD COLUMN IF NOT EXISTS username VARCHAR(100)
  `);

  await pool.query(`
    UPDATE users
    SET username = COALESCE(username, split_part(email, '@', 1))
    WHERE username IS NULL OR username = ''
  `);

  await pool.query(`
    ALTER TABLE users
    ALTER COLUMN username SET NOT NULL
  `);
};

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true, db: "connected" });
  } catch (error) {
    res.status(500).json({ ok: false, db: "disconnected", error: error.message });
  }
});

app.get("/users", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, first_name, last_name, username, email, created_at FROM users ORDER BY id"
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users", details: error.message });
  }
});

app.patch("/users/:id", async (req, res) => {
  const userId = Number(req.params.id);
  const username = String(req.body?.username || "").trim();

  if (!Number.isInteger(userId) || userId <= 0) {
    return res.status(400).json({ error: "Invalid user id" });
  }

  if (!username) {
    return res.status(400).json({ error: "Username is required" });
  }

  try {
    const result = await pool.query(
      `UPDATE users
       SET username = $1
       WHERE id = $2
       RETURNING id, first_name, last_name, username, email, created_at`,
      [username, userId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: "Failed to update user", details: error.message });
  }
});

const startServer = async () => {
  try {
    await ensureUsersSchema();
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
