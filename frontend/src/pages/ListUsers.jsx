import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";

export default function ListUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
      setError("");

        const response = await fetch(`${API_BASE_URL}/api/users`);

        if (!response.ok) {
          throw new Error("Failed to load users");
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) {
          throw new Error("Server did not return JSON");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid response format from server");
        }

        setUsers(data);
      } catch (err) {
        console.error("Error loading users:", err);
        setError("Failed to load users. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // 👇 THIS PART MUST EXIST – it USES users / loading / error
  return (
    <div className="page-container">
      <h1>Users</h1>

      {loading && (
        <div className="loading">
          <div className="spinner" />
          <span>Loading users...</span>
        </div>
      )}

      {error && <div className="error-text">{error}</div>}

      {!loading && !error && users.length === 0 && (
        <p>No users found.</p>
      )}

      {!loading && !error && users.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>City</th>
              <th>State</th>
              <th>Pincode</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id ?? u.name + u.pincode}>
                <td>{u.name}</td>
                <td>{u.age}</td>
                <td>{u.city}</td>
                <td>{u.state}</td>
                <td>{u.pincode}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
