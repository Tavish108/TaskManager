// controllers/projectController.js
const Project = require("../models/Project");
const User = require("../models/User");
const { projectSchema } = require("../validators/validation");

// Create project (owner = logged in user)
exports.createProject = async (req, res) => {
  try {
    const { error } = projectSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ message: error.details[0].message });
    }

    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
      members: [{ user: req.user._id, role: "Manager" }],
    });

    // Add project to owner
    await User.findByIdAndUpdate(req.user._id, {
      $push: { projects: project._id },
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all projects (of current user)
exports.getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      "members.user": req.user._id,
    }).populate("owner", "name email");
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get project by ID
exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId)
      .populate("owner", "name email")
      .populate("members.user", "name email");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add member to project
exports.addProjectMember = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const { userId, role = "Member" } = req.body; // role: "Manager" | "Member"

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const existing = project.members.find(
      (m) => m.user.toString() === userId
    );
    if (existing) {
      return res
        .status(400)
        .json({ message: "User is already a member of this project" });
    }

    project.members.push({ user: userId, role });
    await project.save();

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove member from project
exports.removeProjectMember = async (req, res) => {
  try {
    const projectId = req.params.projectId;
    const { userId } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    const idx = project.members.findIndex(
      (m) => m.user.toString() === userId
    );
    if (idx === -1) {
      return res
        .status(400)
        .json({ message: "User is not a member of this project" });
    }

    project.members.splice(idx, 1);
    await project.save();

    res.json({ message: "Member removed successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};