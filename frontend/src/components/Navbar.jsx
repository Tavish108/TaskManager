import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <h1 className="brand" onClick={() => navigate("/")}>
          Task<span className="brand-accent">Manager</span>
        </h1>

        {user && (
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span className="user-badge">
              Hello, {user.name} ({user.role})
            </span>
            <button
              className="btn btn-secondary"
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;