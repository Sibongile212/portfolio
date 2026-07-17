// Minimal backend for the portfolio contact form.
// Serves the static site AND accepts contact form submissions,
// saving each one to server/messages.json.
//
// Run with:  npm install  &&  npm start
// Then open: http://localhost:3000

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
// Render will automatically inject a port via process.env.PORT
const PORT = process.env.PORT || 3000;
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, '..'))); // serve index.html, styles.css, script.js

function readMessages() {
  if (!fs.existsSync(MESSAGES_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
  } catch {
    return [];
  }
}

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are all required.' });
  }

  const entry = {
    name: String(name).slice(0, 200),
    email: String(email).slice(0, 200),
    message: String(message).slice(0, 5000),
    receivedAt: new Date().toISOString()
  };

  // 1. Write locally (Temporary until next restart/redeploy)
  const messages = readMessages();
  messages.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2));

  // 2. ALERT / PERMANENT LOG: 
  // Because Render free tier resets files, this log ensures you can always 
  // read your messages directly from the Render Dashboard Logs tab!
  console.log("=== NEW CONTACT FORM SUBMISSION ===");
  console.log(`From: ${entry.name} (${entry.email})`);
  console.log(`Date: ${entry.receivedAt}`);
  console.log(`Message: ${entry.message}`);
  console.log("===================================");

  res.status(200).json({ ok: true });
});

// Fallback route handler to serve index.html for any frontend routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Portfolio site running on port ${PORT}`);
});