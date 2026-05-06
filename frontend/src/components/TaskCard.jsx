import { useState } from "react";

const PRIORITY_CLASS = {
  Low: "status-pill-low",
  Medium: "status-pill-medium",
  High: "status-pill-high",
};

const TaskCard = ({ task, onEdit, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title || "");
  const [description, setDescription] = useState(task.description || "");
  const [status, setStatus] = useState(task.status || "To Do");
  const [priority, setPriority] = useState(task.priority || "Medium");
  const [dueDate, setDueDate] = useState(
    task.dueDate ? String(task.dueDate).slice(0, 10) : ""
  );

  const overdue =
    task.dueDate && new Date(task.dueDate) < new Date() && task.status !== "Done";

  const handleSave = async () => {
    await onEdit({
      _id: task._id,
      title,
      description,
      status,
      priority,
      dueDate: dueDate || undefined,
      project: task.project,
    });
    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title || "");
    setDescription(task.description || "");
    setStatus(task.status || "To Do");
    setPriority(task.priority || "Medium");
    setDueDate(task.dueDate ? String(task.dueDate).slice(0, 10) : "");
    setEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm("Delete this task?")) {
      await onDelete(task._id);
    }
  };

  if (editing) {
    return (
      <div className="card task-card">
        <div className="form-group">
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title"
          />
        </div>
        <div className="form-group" style={{ marginTop: "10px" }}>
          <textarea
            className="input"
            rows="3"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
          />
        </div>
        <div className="form-grid" style={{ marginTop: "10px" }}>
          <div className="form-group">
            <select
              className="input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>
          <div className="form-group">
            <select
              className="input"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div className="form-group form-full">
            <input
              type="date"
              className="input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        <div className="task-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            Save
          </button>
          <button className="btn btn-secondary" onClick={handleCancel}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="card task-card">
      <h4 className="task-title">{task.title}</h4>
      <p className="task-desc">{task.description || "No description"}</p>

      <div className="task-row">
        <span className={PRIORITY_CLASS[task.priority] || PRIORITY_CLASS.Medium}>
          {task.priority}
        </span>
        <span className="pill status-pill">{task.status}</span>
        {task.dueDate && (
          <span className="pill status-pill">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
        {overdue && <span className="pill overdue-pill">Overdue</span>}
      </div>

      <div className="task-actions">
        <button className="task-link" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button
          className="task-link"
          style={{ color: "#dc2626" }}
          onClick={handleDelete}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;