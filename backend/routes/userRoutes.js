const { Router } = require("express");
const {
  getUsers,
  getUserById,
} = require("../controllers/userController");

const router = Router();

router.get("/", getUsers);
router.get("/:id", getUserById);

module.exports = router;