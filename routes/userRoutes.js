const express = require("express");
const router = express.Router();

const { createUser, getUsers } = require("../controllers/userController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/role");

router.post("/", createUser);
router.get("/", auth, authorize("admin"), getUsers);

module.exports = router;
