const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "oopd973aw", // change this to your MySQL password
  database: "moosathegreat"
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
    process.exit(1);
  } else {
    console.log("✅ Connected to MySQL Database!");
  }
});

module.exports = db;
