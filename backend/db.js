const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'quiz.db');
const db = new Database(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    date          TEXT    NOT NULL,
    mode          TEXT    NOT NULL,
    exam_number   INTEGER,
    lang          TEXT    NOT NULL,
    score         INTEGER NOT NULL,
    correct       INTEGER NOT NULL,
    incorrect     INTEGER NOT NULL,
    skipped       INTEGER NOT NULL,
    total         INTEGER NOT NULL,
    duration_secs INTEGER NOT NULL,
    passed        INTEGER NOT NULL
  )
`);

const insertStmt = db.prepare(`
  INSERT INTO sessions
    (date, mode, exam_number, lang, score, correct, incorrect, skipped, total, duration_secs, passed)
  VALUES
    (@date, @mode, @exam_number, @lang, @score, @correct, @incorrect, @skipped, @total, @duration_secs, @passed)
`);

function saveResult(data) {
  return insertStmt.run(data);
}

function getHistory(limit = 20) {
  return db.prepare('SELECT * FROM sessions ORDER BY id DESC LIMIT ?').all(limit);
}

module.exports = { saveResult, getHistory };
