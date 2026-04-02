import { useState } from "react";

function Login({ setPage }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    const res = await fetch("http://localhost:8080/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const token = await res.text();

    if (token.includes("Invalid")) {
      alert("Login Failed ❌");
      return;
    }

    localStorage.setItem("token", token);

    alert("Login Success 🔥");
    setPage("dashboard"); // 🔥 redirect
  };

  return (
    <div>
      <h2>🔐 Login</h2>

      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;