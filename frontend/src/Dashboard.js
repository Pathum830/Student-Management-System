import { useState } from "react";

function Dashboard({ setPage }) {

  const [students, setStudents] = useState([]);

  const getStudents = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:8080/students", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const data = await res.json();
    setStudents(data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  return (
    <div className="card">
      <h2>📊 Dashboard</h2>

      <button onClick={getStudents}>Load Students</button>
      <button onClick={logout}>Logout</button>

      <ul>
        {students.map((s, i) => (
          <li key={i}>{s.name} - {s.age}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;