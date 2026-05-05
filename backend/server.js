const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = "soile_secret_key";

const db = new sqlite3.Database("./soile.db", (err) => {
  if (err) {
    console.log("Database connection error:", err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS vocabulary (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kazakh_word TEXT NOT NULL,
      english_translation TEXT NOT NULL,
      example_sentence TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS quizzes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      option_a TEXT,
      option_b TEXT,
      option_c TEXT,
      correct_answer TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      lesson_name TEXT,
      score INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS achievements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      achievement_name TEXT,
      description TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS daily_goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      goal_text TEXT,
      is_completed INTEGER DEFAULT 0
    )
  `);

  db.run(`
    INSERT OR IGNORE INTO vocabulary (id, kazakh_word, english_translation, example_sentence)
    VALUES
    (1, 'Сәлем', 'Hello', 'Сәлем, қалайсың?'),
    (2, 'Рақмет', 'Thank you', 'Көмегіңе рақмет.'),
    (3, 'Кітап', 'Book', 'Бұл менің кітабым.'),
    (4, 'Су', 'Water', 'Маған су керек.'),
    (5, 'Мектеп', 'School', 'Мен мектепке барамын.')
  `);

  db.run(`
    INSERT OR IGNORE INTO quizzes (id, question, option_a, option_b, option_c, correct_answer)
    VALUES
    (1, 'What does "Сәлем" mean?', 'Hello', 'Book', 'Water', 'Hello'),
    (2, 'What does "Рақмет" mean?', 'School', 'Thank you', 'Food', 'Thank you'),
    (3, 'What does "Кітап" mean?', 'Book', 'Car', 'House', 'Book')
  `);
});

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword],
      function (err) {
        if (err) {
          return res.status(500).json({ error: "Registration error" });
        }

        res.json({
          message: "User registered successfully",
          user: {
            id: this.lastID,
            name,
            email,
          },
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: "Registration error" });
  }
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (err) {
      return res.status(500).json({ error: "Login error" });
    }

    if (!user) {
      return res.status(400).json({ error: "User not found" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ error: "Wrong password" });
    }

    const token = jwt.sign({ id: user.id }, SECRET_KEY);

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  });
});

app.get("/vocabulary", (req, res) => {
  db.all("SELECT * FROM vocabulary", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Cannot get vocabulary" });
    }

    res.json(rows);
  });
});

app.get("/quizzes", (req, res) => {
  db.all("SELECT * FROM quizzes", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Cannot get quizzes" });
    }

    res.json(rows);
  });
});

app.post("/progress", (req, res) => {
  const { user_id, lesson_name, score } = req.body;

  db.run(
    "INSERT INTO progress (user_id, lesson_name, score) VALUES (?, ?, ?)",
    [user_id, lesson_name, score],
    function (err) {
      if (err) {
        return res.status(500).json({ error: "Cannot save progress" });
      }

      res.json({ message: "Progress saved" });
    }
  );
});

app.get("/progress/:user_id", (req, res) => {
  const { user_id } = req.params;

  db.all("SELECT * FROM progress WHERE user_id = ?", [user_id], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Cannot get progress" });
    }

    res.json(rows);
  });
});

app.listen(5000, () => {
  console.log("Soile backend is running on port 5000");
});