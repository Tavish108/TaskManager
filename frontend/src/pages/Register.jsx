import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      await register(name, email, password, "Member");
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card auth-card">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Register to get started</p>

        {error && <div className="alert alert-error" style={{ marginTop: "16px" }}>{error}</div>}

        <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label">Name</label>
            <input
              name="name"
              type="text"
              required
              className="input"
              placeholder="Enter name"
            />
          </div>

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
            Register
          </button>
        </form>

        <p className="auth-subtitle" style={{ marginTop: "16px", textAlign: "center" }}>
          Already have an account?{" "}
          <a href="/login" className="auth-link">
            Log in
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;