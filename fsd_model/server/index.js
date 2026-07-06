const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { users, authMiddleware, requireRole } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174'] }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const role = req.user ? req.user.role : 'guest';
    const timestamp = Date.now();
    const safeName = file.originalname.replace(/[^a-zA-Z0-9.\-_/]/g, '_');
    cb(null, `${role}_${req.user.id}_${timestamp}_${safeName}`);
  }
});
const upload = multer({ storage });

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find((u) => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  res.json({ token: user.id, user: { id: user.id, username: user.username, role: user.role } });
});

app.get('/api/profile', authMiddleware, (req, res) => {
  res.json({ user: { id: req.user.id, username: req.user.username, role: req.user.role } });
});

app.get('/api/users', authMiddleware, requireRole(['admin']), (req, res) => {
  res.json(users.map((u) => ({ id: u.id, username: u.username, role: u.role })));
});

app.post('/api/upload/resume', authMiddleware, requireRole(['student', 'employee']), upload.single('resume'), (req, res) => {
  res.json({ message: 'Resume uploaded', file: req.file.filename, path: `/uploads/${req.file.filename}` });
});

app.post('/api/upload/certificate', authMiddleware, requireRole(['student', 'employee']), upload.single('certificate'), (req, res) => {
  res.json({ message: 'Certificate uploaded', file: req.file.filename, path: `/uploads/${req.file.filename}` });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
