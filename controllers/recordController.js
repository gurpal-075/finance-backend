const { records } = require("../models/db");

const generateId = () => Math.random().toString(36).substring(2, 9);

exports.createRecord = (req, res) => {
  const { amount, type, category, date } = req.body;

  if (!amount || !type || !category || !date)
    return res.status(400).json({ message: "Missing fields" });

  const record = {
    id: generateId(),
    amount,
    type,
    category,
    date: new Date(date),
  };

  records.push(record);
  res.status(201).json(record);
};

exports.getRecords = (req, res) => {
  res.json(records);
};
