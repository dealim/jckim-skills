const fs = require('fs');
const path = require('path');
const os = require('os');

const FILE = path.join(os.homedir(), '.notes', 'notes.json');

function load() {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, 'utf8'));
}

function save(notes) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(notes, null, 2));
}

module.exports = { load, save };
