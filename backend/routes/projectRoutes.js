const { Router } = require("express");
const {
  createProject,
  getProjects,
  getProjectById,
  addProjectMember,
  removeProjectMember,
} = require("../controllers/projectController");

const { protect, authorizeProjectOwnerOrAdmin } = require("../middleware/auth");

const router = Router();

router.post("/", protect, createProject);
router.get("/", protect, getProjects);
router.get("/:projectId", protect, getProjectById);
router.patch("/:projectId/add-member", protect, authorizeProjectOwnerOrAdmin, addProjectMember);
router.patch("/:projectId/remove-member", protect, authorizeProjectOwnerOrAdmin, removeProjectMember);

module.exports = router;