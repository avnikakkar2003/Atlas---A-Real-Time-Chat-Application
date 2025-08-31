import React, { useState } from "react";
import axios from "axios";

export default function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/authenticate", { username });
      setUser(res.data);
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      {!user ? (
        <form onSubmit={handleLogin}>
          <h2>Login to Chat</h2>
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
      ) : (
        <h2>Welcome, {user.username}! 🎉</h2>
      )}
    </div>
  );
}