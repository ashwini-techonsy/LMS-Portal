import React from "react";
import AdminBatches from "./AdminBatches";
import AdminCourses from "./AdminCourses";

function AdminDashboard() {
  return (
    <div style={{ padding: 30 }}>
      <h2>Admin Panel</h2>

      <div style={{ display: "flex", gap: "40px", marginTop: "20px" }}>
        
        {/* Left side – Batch Management */}
        <div style={{ flex: 1, border: "1px solid #ddd", padding: "20px" }}>
          <h3>Batches</h3>
          <AdminBatches />
        </div>

        {/* Right side – Course Management */}
        <div style={{ flex: 1, border: "1px solid #ddd", padding: "20px" }}>
          <h3>Courses</h3>
          <AdminCourses />
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
