import { useEffect, useState } from "react";

export default function Services() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/api/courses")
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  return (
    <section id="services" className="services-section">
      <h2 className="section-title">OUR COURSES</h2>

      <div className="services-container">
        {courses.map((course) => (
          <div className="service-card" key={course.id}>
            <div className="icon">📘</div>
            <h3>{course.title}</h3>
            <p>Category: {course.category}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
