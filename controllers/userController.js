const { users } = require("../models/db");

const generateId = () => Math.random().toString(36).substring(2, 9);

exports.createUser = (req, res) => {
  const { name, role } = req.body;
  if (!name || !role) return res.status(400).json({ message: "Missing fields" });

  const user = { id: generateId(), name, role, active: true };
  users.push(user);
  res.status(201).json(user);
};

exports.getUsers = (req, res) => {
  res.json(users);
};
