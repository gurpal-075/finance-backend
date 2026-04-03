const { users } = require("../models/db");

const mockAuth = (req, res, next) => {
  const userId = req.headers["user-id"];
  const user = users.find((u) => u.id === userId);

  if (!user) return res.status(401).json({ message: "Unauthorized" });

  req.user = user;
  next();
};

module.exports = mockAuth;
