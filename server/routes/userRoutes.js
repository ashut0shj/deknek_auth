const express = require("express");
const router = express.Router();
const { verifyToken } = require("../middleware/auth");
const { syncUser, getMe, getAllUsers } = require("../controllers/userController");

router.post("/sync", verifyToken, syncUser);
router.get("/me", verifyToken, getMe);
router.get("/", verifyToken, getAllUsers);

module.exports = router;
