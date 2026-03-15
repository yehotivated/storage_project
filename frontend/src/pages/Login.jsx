// pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        username,
        password,
      });

      if (res.data.message === "Login success") {
            localStorage.setItem("username", res.data.username);
            localStorage.setItem("userId", res.data.userId);

            onLogin(res.data);
            navigate("/dashboard");
          }else {
        setError(res.data.message);
      }
    } catch (err) {
      console.log(err);
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-left-panel">
        <h1>Welcome!</h1>
        <p>
          Capturing memories with the one you love matters because photos hold the moments your heart never wants time to erase.
        </p>
        <button className="learn-more-btn">Learn More</button>
      </div>
      <div className="login-right-panel">
        <form onSubmit={handleSubmit} className="login-form">
          <h2>Sign in</h2>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error-msg">{error}</p>}
          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;