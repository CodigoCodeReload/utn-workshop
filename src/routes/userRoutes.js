const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');

// Dummy user data for demonstration
let users = [
  { id: 1, username: 'admin', email: 'admin@example.com', role: 'admin' },
  { id: 2, username: 'user1', email: 'user1@example.com', role: 'user' },
  { id: 3, username: 'user2', email: 'user2@example.com', role: 'user' }
];
let nextUserId = 4;

// GET /api/users (Protected)
router.get('/', authenticateToken, (req, res) => {
  // In a real app, you might filter based on user role
  res.json(users);
});

// GET /api/users/:id (Protected)
router.get('/:id', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (user) {
    // In a real app, check if the logged-in user is authorized to view this user
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

// POST /api/users (Protected)
router.post('/', authenticateToken, (req, res) => {
  const { username, email, role } = req.body;
  // In a real app, check if the logged-in user has permission to create users
  if (!username || !email || !role) {
    return res.status(400).json({ message: 'Username, email, and role are required' });
  }
  const newUser = {
    id: nextUserId++,
    username,
    email,
    role
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = router;
