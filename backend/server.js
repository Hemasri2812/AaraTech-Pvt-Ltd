const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "*"
}));
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
  host: "127.0.0.1",
  port: 3307,
  user: "root",
  password: "",
  database: "aaratech"
});

// DB CONNECT CHECK
db.connect((err) => {
  if (err) {
    console.log("DB Error", err);
  } else {
    console.log("Database Connected");
  }
});

// TEST ROUTE
app.get("/", (req, res) => {
  res.send("AaraTech Backend is Running 🚀");
});

// ✅ CONTACT API (FIXED + DEBUG VERSION)
app.post("/contact", (req, res) => {
  console.log("REQUEST BODY:", req.body);

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    console.log("EMPTY DATA RECEIVED");
    return res.json({ success: false, error: "Empty fields" });
  }

  const sql = "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)";

  db.query(sql, [name, email, message], (err, result) => {
    if (err) {
      console.log("DB ERROR:", err);
      return res.json({ success: false, error: err });
    }

    console.log("INSERT SUCCESS");
    res.json({ success: true });
  });
});

// START SERVER
app.listen(3000, () => {
  console.log("Server running on port 3000");
});