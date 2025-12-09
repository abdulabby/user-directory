import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiClient, setAuthToken } from "../api";
import { toast } from "react-toastify";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.username || !form.password) {
      setError("Username and password are required.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await apiClient.post("/api/auth/login", {
        username: form.username,
        password: form.password,
      });

      const token = response.data.token;
      if (!token) {
        throw new Error("No token returned from server");
      }

      // 🔥 THIS is the important part
      setAuthToken(token);

      toast.success("Login successful");
      navigate("/list");
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid username or password.");
      toast.error("Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <h1>Login</h1>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            name="username"
            className="form-input"
            value={form.username}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-input"
            value={form.password}
            onChange={handleChange}
          />
        </div>

        {error && <div className="error-text">{error}</div>}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? "Logging in..." : "Login"}
        </button>
      </form>

      <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#6b7280" }}>
        Demo credentials: <strong>admin / password123</strong>
      </p>
    </div>
  );
}
