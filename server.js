const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// DB connection
const db = mysql.createConnection({
  host: "127.0.0.1", 
  user: "root",
  password: "Password@123",
  database: "hotel_db"
});

db.connect(err => {
  if (err) {
    console.log("❌ DB Error:", err);
  } else {
    console.log("✅ Connected to MySQL");
  }
});

// Home route
app.get("/", (req, res) => {
  res.send("Server is working");
});

// CREATE
app.post("/book", (req, res) => {
  const { name, email, checkin, checkout, room_type } = req.body;
  const sql = "INSERT INTO bookings (name, email, checkin, checkout, room_type) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, checkin, checkout, room_type], (err, result) => {
    if (err) return res.status(500).send(err.message);
    res.send("Booking Saved Successfully!");
  });
});

// READ
app.get("/bookings", (req, res) => {
  const sql = "SELECT * FROM bookings";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).send("Error fetching bookings");
    res.json(result);
  });
});

// DELETE
app.delete("/booking/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM bookings WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).send("Delete failed");
    res.send("Deleted Successfully");
  });
});

// UPDATE
app.put("/booking/:id", (req, res) => {
  const id = req.params.id;
  const { name, email, checkin, checkout, room_type } = req.body;

  const sql = "UPDATE bookings SET name=?, email=?, checkin=?, checkout=?, room_type=? WHERE id=?";

  db.query(sql, [name, email, checkin, checkout, room_type, id], (err, result) => {
    if (err) {
      console.log("❌ UPDATE ERROR:", err);
      return res.status(500).send(err.message);
    }
    if (result.affectedRows === 0) {
      return res.status(404).send("No booking found with this ID");
    }
    console.log("✅ UPDATE SUCCESS for ID:", id);
    res.send("Updated Successfully");
  });
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://127.0.0.1:3000");
});