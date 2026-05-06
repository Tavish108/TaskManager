const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasksByProject,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const {
  protect,
  authorizeProjectOwnerOrAdmin,
} = require("../middleware/auth");

router.post("/", protect, authorizeProjectOwnerOrAdmin, createTask);
router.get("/project/:projectId", protect, getTasksByProject);
router.patch("/:taskId", protect, updateTask);
router.delete("/:taskId", protect, deleteTask);

module.exports = router;