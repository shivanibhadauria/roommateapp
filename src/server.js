const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");
const pool = require("./config/db");





const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", require("./routes/authRoutes.js"));
app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/insert-test", async (req, res) => {
  try {
    const result = await pool.query(
      `INSERT INTO users (name, email, password)
       VALUES ($1, $2, $3)
       RETURNING *`,
      ["Test User", "test@example.com", "dummyhashedpassword"]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("FULL ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});