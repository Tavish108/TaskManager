import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../config/api";
import TaskBoard from "../components/TaskBoard";

const ProjectTasks = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showTaskForm, setShowTaskForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "To Do",
    priority: "Medium",
    dueDate: "",
  });

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError("");

        const [projRes, tasksRes] = await Promise.all([
          api.get(`/projects/${projectId}`),
          api.get(`/tasks/project/${projectId}`),
        ]);

        setProject(projRes.data);
        setTasks(Array.isArray(tasksRes.data) ? tasksRes.data : []);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load project tasks");
      } finally {
        setLoading(false);
      }
    };

    if (!projectId) {
      setError("Invalid project id");
      setLoading(false);
      return;
    }

    load();
  }, [projectId]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const toDo = tasks.filter((t) => t.status === "To Do").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const done = tasks.filter((t) => t.status === "Done").length;
    const overdue = tasks.filter(
      (t) =>
        t.dueDate &&
        new Date(t.dueDate) < new Date() &&
        t.status !== "Done"
    ).length;

    return { total, toDo, inProgress, done, overdue };
  }, [tasks]);

  const handleCreateTask = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Task title is required");
      return;
    }

    try {
      const payload = {
        title: form.title,
        description: form.description,
        status: form.status,
        priority: form.priority,
        dueDate: form.dueDate || undefined,
        project: projectId,
      };

      const res = await api.post("/tasks", payload);
      setTasks((prev) => [res.data, ...prev]);
      setShowTaskForm(false);
      setForm({
        title: "",
        description: "",
        status: "To Do",
        priority: "Medium",
        dueDate: "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create task");
    }
  };

  if (loading) return <div className="container">Loading project...</div>;

  return (
    <>
      <Navbar />
      <div className="container">
        {error && (
          <div className="alert alert-error" style={{ marginBottom: "16px" }}>
            {error}
          </div>
        )}

        {!error && project && (
          <>
            <div className="section-header">
              <div>
                <h2 className="section-title">Tasks: {project.name}</h2>
                <p className="section-text">
                  Track tasks, status, and overdue items
                </p>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate("/")}
                >
                  Back
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => setShowTaskForm(true)}
                >
                  Add Task
                </button>
              </div>
            </div>

            <div className="stats-grid">
              <div className="card stat-card">
                <p className="stat-label">Total</p>
                <p className="stat-value">{stats.total}</p>
              </div>
              <div className="card stat-card">
                <p className="stat-label">To Do</p>
                <p className="stat-value" style={{ color: "#2563eb" }}>
                  {stats.toDo}
                </p>
              </div>
              <div className="card stat-card">
                <p className="stat-label">In Progress</p>
                <p className="stat-value" style={{ color: "#d97706" }}>
                  {stats.inProgress}
                </p>
              </div>
              <div className="card stat-card">
                <p className="stat-label">Done</p>
                <p className="stat-value" style={{ color: "#16a34a" }}>
                  {stats.done}
                </p>
              </div>
              <div className="card stat-card">
                <p className="stat-label">Overdue</p>
                <p className="stat-value" style={{ color: "#dc2626" }}>
                  {stats.overdue}
                </p>
              </div>
            </div>

            {showTaskForm && (
              <div className="modal-backdrop">
                <div className="card modal">
                  <div className="modal-header">
                    <h3 className="modal-title">Create New Task</h3>
                    <button
                      className="btn btn-secondary"
                      type="button"
                      onClick={() => setShowTaskForm(false)}
                    >
                      Close
                    </button>
                  </div>

                  <form onSubmit={handleCreateTask}>
                    <div className="form-grid">
                      <div className="form-group form-full">
                        <label className="form-label">Title *</label>
                        <input
                          className="input"
                          value={form.title}
                          onChange={(e) =>
                            setForm({ ...form, title: e.target.value })
                          }
                          placeholder="Task title"
                        />
                      </div>

                      <div className="form-group form-full">
                        <label className="form-label">Description</label>
                        <textarea
                          className="input"
                          rows="3"
                          value={form.description}
                          onChange={(e) =>
                            setForm({ ...form, description: e.target.value })
                          }
                          placeholder="Task details"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Status</label>
                        <select
                          className="input"
                          value={form.status}
                          onChange={(e) =>
                            setForm({ ...form, status: e.target.value })
                          }
                        >
                          <option>To Do</option>
                          <option>In Progress</option>
                          <option>Done</option>
                        </select>
                      </div>

                      <div className="form-group">
                        <label className="form-label">Priority</label>
                        <select
                          className="input"
                          value={form.priority}
                          onChange={(e) =>
                            setForm({ ...form, priority: e.target.value })
                          }
                        >
                          <option>Low</option>
                          <option>Medium</option>
                          <option>High</option>
                        </select>
                      </div>

                      <div className="form-group form-full">
                        <label className="form-label">Due Date</label>
                        <input
                          type="date"
                          className="input"
                          value={form.dueDate}
                          onChange={(e) =>
                            setForm({ ...form, dueDate: e.target.value })
                          }
                        />
                      </div>

                      <div className="form-actions form-full">
                        <button className="btn btn-primary" type="submit">
                          Create Task
                        </button>
                        <button
                          className="btn btn-secondary"
                          type="button"
                          onClick={() => setShowTaskForm(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <TaskBoard
              tasks={tasks}
              onUpdate={(updatedTask) =>
                setTasks((prev) =>
                  prev.map((t) =>
                    t._id === updatedTask._id ? updatedTask : t
                  )
                )
              }
              onDelete={(taskId) =>
                setTasks((prev) => prev.filter((t) => t._id !== taskId))
              }
            />
          </>
        )}

        {!error && !project && !loading && (
          <div className="empty-state">Project not found</div>
        )}
      </div>
    </>
  );
};

export default ProjectTasks;