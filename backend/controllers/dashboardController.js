const Project = require("../models/Project");
const Task = require("../models/Task");

// @desc    Get dashboard stats for logged-in user
// @route   GET /api/dashboard
// @access  Private
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const totalProjects = await Project.countDocuments({ user: userId });
    const totalTasks = await Task.countDocuments({ user: userId });
    const completedTasks = await Task.countDocuments({
      user: userId,
      status: "Completed",
    });
    const pendingTasks = totalTasks - completedTasks;
    const inProgressTasks = await Task.countDocuments({
      user: userId,
      status: "In Progress",
    });
    const todoTasks = await Task.countDocuments({
      user: userId,
      status: "To Do",
    });

    // Per-project reporting breakdown: task counts & completion % for each project
    const projects = await Project.find({ user: userId }).sort({ createdAt: -1 });

    const projectReports = await Promise.all(
      projects.map(async (project) => {
        const projectTotalTasks = await Task.countDocuments({
          project: project._id,
        });
        const projectCompletedTasks = await Task.countDocuments({
          project: project._id,
          status: "Completed",
        });
        const completionPercent =
          projectTotalTasks > 0
            ? Math.round((projectCompletedTasks / projectTotalTasks) * 100)
            : 0;

        return {
          _id: project._id,
          name: project.name,
          totalTasks: projectTotalTasks,
          completedTasks: projectCompletedTasks,
          completionPercent,
        };
      })
    );

    res.json({
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      todoTasks,
      projectReports,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
