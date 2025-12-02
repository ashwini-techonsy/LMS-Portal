import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // THIS IS IMPORTANT

  return (
    <nav style={{ padding: 12, background: "#222", color: "white" }}>
      <Link to="/" style={{ marginRight: 12, color: "white" }}>
        Courses
      </Link>

      {/* NOT LOGGED IN */}
      {!token && (
        <>
          <Link to="/login" style={{ marginRight: 12, color: "white" }}>
            Login
          </Link>
          <Link to="/register" style={{ color: "white" }}>
            Register
          </Link>
        </>
      )}

      {/* USER ONLY */}
      {token && role === "user" && (
        <>
          <Link to="/user" style={{ marginLeft: 12, color: "white" }}>
            User Dashboard
          </Link>
        </>
      )}

      {/* ADMIN ONLY */}
      {token && role === "admin" && (
        <>
          <Link to="/admin" style={{ marginLeft: 12, color: "white" }}>
            Admin Dashboard
          </Link>
        </>
      )}

      {/* LOGOUT */}
      {token && (
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          style={{ marginLeft: 12 }}
        >
          Logout
        </button>
      )}
    </nav>
  );
}

export default Navbar;
