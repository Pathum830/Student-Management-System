import "./App.css";
import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";

function App() {

  // 🔥 page state (login / dashboard)
  const [page, setPage] = useState("login");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>🚀 My Fullstack App</h1>

      {/* 🟢 LOGIN PAGE */}
      {page === "login" && <Login setPage={setPage} />}

      {/* 🟢 DASHBOARD PAGE */}
      {page === "dashboard" && <Dashboard setPage={setPage} />}

    </div>
  );
}

export default App;