// server.js
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let users = [];

// GET users
app.get('/api/users', (req, res) => {
  res.json(users);
});

// POST user
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  users.push({ name, email });
  res.status(201).json({ message: "User added successfully" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
