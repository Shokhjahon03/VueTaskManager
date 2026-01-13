import express from "express";
import sqlite3 from "sqlite3";
import cors from "cors";

const app = express();
app.use(cors());

const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.error("Database error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
      res.status(500).json({
        success: false,
        error: err.message,
      });
    } else {
      res.json({
        success: true,
        data: rows,
      });
    }
  });
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
