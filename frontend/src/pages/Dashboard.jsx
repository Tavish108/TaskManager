import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../config/api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setError("");
        const res = await api.get("/projects");
        setProjects(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load projects");
      }
    };
    fetchProjects();
  }, []);

  const handleCreateProject = async () => {
    const name = prompt("Enter project name:");
    if (!name) return;

    try {
      const res = await api.post("/projects", { name });
      setProjects((prev) => [...prev, res.data]);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create project");
    }
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <div className="section-header">
          <div>
            <h2 className="section-title">Projects</h2>
            <p className="section-text">Create and manage your projects</p>
          </div>
          <button className="btn btn-primary" onClick={handleCreateProject}>
            Create Project
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {!error && projects.length === 0 ? (
          <div className="empty-state">No projects found</div>
        ) : (
          <div className="grid-projects">
            {projects.map((proj) => (
              <div
                key={proj._id}
                onClick={() => navigate(`/project/${proj._id}`)}
                className="card project-card"
              >
                <h3 className="project-name">{proj.name}</h3>
                <p className="project-desc">
                  {proj.description || "No description"}
                </p>
                <div className="project-meta">
                  Owner: {proj.owner?.name || "Unknown"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;