import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card auth-card">
        <h1 className="auth-title">Task Manager</h1>
        <p className="auth-subtitle">Sign in to continue</p>

        {error && <div className="alert alert-error" style={{ marginTop: "16px" }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label">Email</label>
            <input
              name="email"
              type="email"
              required
              className="input"
              placeholder="Enter email"
            />
          </div>

          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label">Password</label>
            <input
              name="password"
              type="password"
              required
              className="input"
              placeholder="Enter password"
            />
          </div>

          <button className="btn btn-primary" type="submit" style={{ width: "100%" }}>
            Login
          </button>
        </form>

        <p className="auth-subtitle" style={{ marginTop: "16px", textAlign: "center" }}>
          No account?{" "}
          <a href="/register" className="auth-link">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;