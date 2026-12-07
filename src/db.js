const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');

const dataDir = path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, 'portfolio.sqlite'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.exec(`
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  tools TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '',
  summary TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS contact_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  topic TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS uploaded_files (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  original_name TEXT NOT NULL,
  stored_name TEXT NOT NULL UNIQUE,
  mime_type TEXT NOT NULL,
  size INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`);
const initialProjects = [
  ['ai','Multi-Persona AI Judging Pipeline','Python, ChatGPT personas','Complete','Braw.png','A Python application built for an AI Summer Camp capstone, where separate AI judge personas score student presentations and generate a ranked leaderboard.','Designed to evaluate eight student presentations with separate creativity, content, and design judges to help reduce inconsistent scoring.',0],
  ['village','The Village App','HTML/CSS (prototype)','In progress','PayDay.png','A neighborhood community app where people post services, products, events and local issues.','The HTML/CSS prototype and formal project proposal help neighbors connect and share community resources.',1],
  ['tbd1','TBD','TBD','TBD','','Future project.','',2],
  ['tbd2','TBD','TBD','TBD','','Future project.','',3]
];
if (db.prepare('SELECT COUNT(*) AS n FROM projects').get().n === 0) {
  const insert = db.prepare('INSERT INTO projects (id,title,tools,status,image,summary,details,position) VALUES (?,?,?,?,?,?,?,?)');
  db.transaction(() => { initialProjects.forEach(row => insert.run(...row)); })();
}
module.exports = db;
