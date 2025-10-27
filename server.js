const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const cors = require('cors');

const app = express();
const DATA_FILE = path.join(__dirname, 'registrations.json');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

async function readRegs() {
  try {
    const txt = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(txt || '[]');
  } catch (e) {
    if (e.code === 'ENOENT') return [];
    throw e;
  }
}

async function writeRegs(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

app.post('/api/register', async (req, res) => {
  const { name, email, phone, ticketType, organization, notes, consent, event } = req.body;
  if (!name || !email || !ticketType || !event) {
    return res.status(400).json({ error: 'Missing required fields: name, email, ticketType, event' });
  }
  const reg = {
    id: Date.now(),
    name,
    email,
    phone: phone || '',
    ticketType,
    event,
    organization: organization || '',
    notes: notes || '',
    consent: !!consent,
    createdAt: new Date().toISOString()
  };

  try {
    const regs = await readRegs();
    regs.push(reg);
    await writeRegs(regs);
    res.json({ success: true, registration: reg });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save registration' });
  }
});

app.get('/api/registrations', async (req, res) => {
  try {
    const regs = await readRegs();
    res.json(regs);
  } catch (e) {
    res.status(500).json({ error: 'Failed to read registrations' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
