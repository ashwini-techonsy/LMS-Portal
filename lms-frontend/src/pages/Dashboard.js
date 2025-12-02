import React from "react";

function Dashboard() {
  const role = localStorage.getItem("role");

  return (
    <div style={{ padding: 30 }}>
      <h2>Dashboard</h2>

      {/* User ONLY */}
      {role === "user" && (
        <p>
          Go to your <a href="/user">User Dashboard</a>
        </p>
      )}

      {/* Admin ONLY */}
      {role === "admin" && (
        <p>
          Go to your <a href="/admin">Admin Dashboard</a>
        </p>
      )}

      {/* No role — should not happen */}
      {!role && <p>Please login first.</p>}
    </div>
  );
}

export default Dashboard;
