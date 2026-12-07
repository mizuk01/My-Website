require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const path = require('node:path');
const db = require('./src/db');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: {
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'", 'https://esm.sh'],
    connectSrc: ["'self'", 'https://esm.sh'],
    styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    imgSrc: ["'self'", 'data:'],
    fontSrc: ["'self'", 'https://esm.sh', 'https://fonts.gstatic.com']
  }
}}));
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/contact', (req, res) => {
  const clean = (value, limit) => typeof value === 'string' ? value.trim().slice(0, limit) : '';
  const name = clean(req.body?.name, 120);
  const email = clean(req.body?.email, 254);
  const topic = clean(req.body?.topic, 80) || 'other';
  const message = clean(req.body?.message, 500);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return res.status(400).json({ error: 'Provide a name, valid email, and message of at least 10 characters.' });
  }
  db.prepare('INSERT INTO contact_messages (name,email,topic,message) VALUES (?,?,?,?)').run(name, email, topic, message);
  res.status(201).json({ sent: true });
});

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
if (require.main === module) app.listen(PORT, () => console.log(`Portfolio running at http://localhost:${PORT}`));
module.exports = app;
