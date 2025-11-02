const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ✅ REGISTER USER
exports.register = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required." });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const query = "INSERT INTO users (username, password) VALUES (?, ?)";

    db.query(query, [username, hashedPassword], (err, result) => {
      if (err) {
        console.error("❌ Database error:", err);
        return res.status(500).json({ message: "Database error", error: err.sqlMessage });
      }

      res.status(201).json({ message: "✅ User registered successfully!" });
    });
  } catch (err) {
    res.status(500).json({ message: "Error registering user." });
  }
};

// ✅ LOGIN USER
exports.login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required." });
  }

  const query = "SELECT * FROM users WHERE username = ?";

  db.query(query, [username], async (err, results) => {
    if (err) {
      console.error("❌ Database error:", err);
      return res.status(500).json({ message: "Database error." });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found." });
    }

    const user = results[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return res.status(401).json({ message: "Invalid password." });
    }

    // 🔑 Generate JWT Token
    const token = jwt.sign(
      { id: user.id, username: user.username },
      "moosa_secret_key", // keep secret safe!
      { expiresIn: "2h" }
    );

    res.status(200).json({
      message: "✅ Login successful!",
      token: token
    });
  });
};
