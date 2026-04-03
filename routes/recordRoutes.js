const express = require("express");
const router = express.Router();

const { createRecord, getRecords } = require("../controllers/recordController");
const auth = require("../middleware/auth");
const authorize = require("../middleware/role");

router.post("/", auth, authorize("admin"), createRecord);
router.get("/", auth, authorize("admin", "analyst"), getRecords);

module.exports = router;
