import { useMemo, useState } from "react";
import TaskCard from "./TaskCard";
import api from "../config/api";

const STATUSES = ["To Do", "In Progress", "Done"];

const TaskBoard = ({ tasks = [], onUpdate, onDelete }) => {
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  const filteredTasks = useMemo(() => {
    if (filter === "all") return tasks;
    return tasks.filter((t) => t.status === filter);
  }, [tasks, filter]);

  const grouped = useMemo(() => {
    return STATUSES.reduce((acc, status) => {
      acc[status] = filteredTasks.filter((t) => t.status === status);
      return acc;
    }, {});
  }, [filteredTasks]);

  const handleEdit = async (updatedData) => {
    setLoading(true);
    try {
      const res = await api.patch(`/tasks/${updatedData._id}`, updatedData);
      onUpdate?.(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (taskId) => {
    setLoading(true);
    try {
      await api.delete(`/tasks/${taskId}`);
      onDelete?.(taskId);
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="toolbar">
        {["all", ...STATUSES].map((item) => (
          <button
            key={item}
            className={`btn ${filter === item ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setFilter(item)}
          >
            {item === "all" ? "All" : item}
          </button>
        ))}
      </div>

      {loading && <div className="alert alert-info">Updating task...</div>}

      <div className="board">
        {STATUSES.map((status) => (
          <div key={status} className="board-column">
            <div className="board-column-header">
              <h3 className="board-column-title">{status}</h3>
              <span className="board-count">{grouped[status]?.length || 0}</span>
            </div>

            <div className="task-stack">
              {(grouped[status] || []).map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}

              {grouped[status]?.length === 0 && (
                <div className="task-empty">No tasks</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskBoard;