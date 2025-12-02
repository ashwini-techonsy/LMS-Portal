import React, { useEffect, useState } from "react";
import api from "../api/axios";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.get("/auth/courses")
      .then(res => setCourses(res.data.courses))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Available Courses</h2>

      {courses.length === 0 && <p>No courses available.</p>}

      <ul>
        {courses.map(c => (
          <li key={c._id}>
            <strong>{c.title}</strong> — {c.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Courses;
