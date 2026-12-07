require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const db = require('./src/db');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const UPLOAD_DIR = path.join(__dirname, 'uploads');
// keep the upload directory available before any file requests arrive.
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
app.disable('x-powered-by');
// react is imported via esm.sh in the provided HTML, so permit that CDN.
app.use(helmet({ contentSecurityPolicy: {
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", 'https://esm.sh'],
    connectSrc: ["'self'", 'https://esm.sh'],
    styleSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", 'data:'],
    fontSrc: ["'self'", 'https://esm.sh']
  }
}}));
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public')));

const projectFields = ['title', 'tools', 'status', 'image', 'summary', 'details'];
// normalize user-provided text and keep stored values within predictable limits.
const clean = (value, limit = 500) => typeof value === 'string' ? value.trim().slice(0, limit) : '';
const sendError = (res, status, message) => res.status(status).json({ error: message });

// Health check and project CRUD endpoints.
app.get('/api/health', (req,res) => res.json({ status: 'ok', database: 'sqlite', timestamp: new Date().toISOString() }));
app.get('/api/projects', (req,res) => res.json(db.prepare('SELECT * FROM projects ORDER BY position, created_at, id').all()));
app.post('/api/projects', (req,res) => {
  const title = clean(req.body?.title, 150);
  if (!title) return sendError(res, 400, 'title is required');
  const row = Object.fromEntries(projectFields.map(field => [field, clean(req.body?.[field], field === 'details' ? 2000 : 500)]));
  const id = crypto.randomUUID();
  const position = db.prepare('SELECT COALESCE(MAX(position),-1)+1 AS pos FROM projects').get().pos;
  db.prepare('INSERT INTO projects (id,title,tools,status,image,summary,details,position) VALUES (@id,@title,@tools,@status,@image,@summary,@details,@position)').run({ id, ...row, position });
  res.status(201).json(db.prepare('SELECT * FROM projects WHERE id=?').get(id));
});
app.put('/api/projects/:id', (req,res) => {
  const existing = db.prepare('SELECT * FROM projects WHERE id=?').get(req.params.id);
  if (!existing) return sendError(res, 404, 'Project not found');
  const next = Object.fromEntries(projectFields.map(field => [field, req.body?.[field] === undefined ? existing[field] : clean(req.body[field], field === 'details' ? 2000 : 500)]));
  if (!next.title) return sendError(res, 400, 'title is required');
  db.prepare('UPDATE projects SET title=@title,tools=@tools,status=@status,image=@image,summary=@summary,details=@details WHERE id=@id').run({ id: existing.id, ...next });
  res.json(db.prepare('SELECT * FROM projects WHERE id=?').get(existing.id));
});
app.delete('/api/projects/:id', (req,res) => {
  const result = db.prepare('DELETE FROM projects WHERE id=?').run(req.params.id);
  if (!result.changes) return sendError(res, 404, 'Project not found');
  res.status(204).end();
});
app.post('/api/contact', (req,res) => {
  const name = clean(req.body?.name, 120);
  const email = clean(req.body?.email, 254);
  const topic = clean(req.body?.topic, 80) || 'other';
  const message = clean(req.body?.message, 500);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return sendError(res, 400, 'Provide a name (2+ characters), valid email and message (10+ characters)');
  }
  const result = db.prepare('INSERT INTO contact_messages (name,email,topic,message) VALUES (?,?,?,?)').run(name,email,topic,message);
  res.status(201).json({ id: result.lastInsertRowid, saved: true });
});

// Generate server-side filenames and enforce upload size and type limits.
const storage = multer.diskStorage({
  destination: UPLOAD_DIR,
  filename: (req,file,cb) => cb(null, `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase().slice(0,12).replace(/[^.a-z0-9]/g,'')}`)
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024, files: 1 }, fileFilter: (req,file,cb) => {
  const permitted = ['text/plain','application/pdf','image/png','image/jpeg','image/webp','application/zip'];
  if (!permitted.includes(file.mimetype)) return cb(new Error('Unsupported file type (TXT, PDF, PNG, JPG, WEBP, ZIP only)'));
  cb(null,true);
}});
app.post('/api/files', upload.single('file'), (req,res) => {
  if (!req.file) return sendError(res, 400, 'Upload one file in multipart field named file');
  try {
    const result = db.prepare('INSERT INTO uploaded_files (original_name,stored_name,mime_type,size) VALUES (?,?,?,?)').run(path.basename(req.file.originalname).slice(0,255),req.file.filename,req.file.mimetype,req.file.size);
    res.status(201).json({ id: result.lastInsertRowid, name: req.file.originalname, size: req.file.size });
  } catch(err) { fs.unlink(req.file.path,()=>{}); throw err; }
});
app.get('/api/files', (req,res) => res.json(db.prepare('SELECT id,original_name AS name,mime_type AS mimeType,size,created_at AS createdAt FROM uploaded_files ORDER BY id DESC').all()));
app.get('/api/files/:id', (req,res) => {
  const file = db.prepare('SELECT * FROM uploaded_files WHERE id=?').get(req.params.id);
  if (!file) return sendError(res,404,'File not found');
  const diskPath = path.join(UPLOAD_DIR,file.stored_name);
  if (!fs.existsSync(diskPath)) return sendError(res,404,'File missing from server');
  res.download(diskPath,file.original_name);
});

// Proxy repository lookups so the browser does not need to call GitHub directly.
app.get('/api/github/:username/repos', async (req,res) => {
  const username = req.params.username;
  if (!/^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username)) return sendError(res,400,'Invalid GitHub username');
  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`, {
      headers: { 'Accept':'application/vnd.github+json', 'User-Agent':'hw5-node-portfolio', ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) },
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) return sendError(res,response.status === 404 ? 404 : 502,response.status === 404 ? 'GitHub user not found' : `GitHub request failed (${response.status})`);
    res.json(await response.json());
  } catch { sendError(res,502,'Could not reach GitHub'); }
});
app.use('/api', (req,res) => sendError(res,404,'API route not found'));

// Convert upload errors to client responses and hide unexpected details.
app.use((err,req,res,next) => {
  if (err instanceof multer.MulterError) return sendError(res,400,err.message);
  if (err.message?.startsWith('Unsupported file type')) return sendError(res,400,err.message);
  console.error(err);
  sendError(res,500,'Internal server error');
});
if (require.main === module) app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
module.exports = app;
