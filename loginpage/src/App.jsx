import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Dashboard from "./Dashboard";
import "./App.css";

const AuthPage = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [loginData, setLoginData] = useState({ username: "", password: "", role: "ROLE_USER" });
  const [signupData, setSignupData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    role: "ROLE_USER",
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      if (!response.ok) {
        const text = await response.text();
        alert(text || "Login failed ❌");
        return;
      }

      const result = await response.json();
      localStorage.setItem("token", result.token);
      alert("Login successful ✅");
      navigate("/dashboard"); // redirect after login
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();

    if (signupData.password !== signupData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
      });

      if (!response.ok) {
        const text = await response.text();
        alert(text || "Signup failed ❌");
        return;
      }

      const result = await response.json();
      localStorage.setItem("token", result.token);
      alert("Signup successful 🎉");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="wrapper">
      <div className="title-text">
        <div className={`title ${isLogin ? "login" : "signup"}`}>
          {isLogin ? "Login Form" : "Signup Form"}
        </div>
      </div>

      <div className="form-container">
        <div className="slide-controls">
          <input
            type="radio"
            name="slide"
            id="login"
            checked={isLogin}
            onChange={() => setIsLogin(true)}
          />
          <input
            type="radio"
            name="slide"
            id="signup"
            checked={!isLogin}
            onChange={() => setIsLogin(false)}
          />
          <label htmlFor="login" className="slide login">Login</label>
          <label htmlFor="signup" className="slide signup">Signup</label>
          <div className="slider-tab" style={{ left: isLogin ? "0%" : "50%" }}></div>
        </div>

        <div
          className="form-inner"
          style={{
            transform: isLogin ? "translateX(0%)" : "translateX(-50%)",
            transition: "transform 0.6s cubic-bezier(0.68,-0.55,0.265,1.55)",
          }}
        >
          {/* LOGIN FORM */}
          <form className="login" onSubmit={handleLoginSubmit}>
            <div className="field">
              <input
                type="text"
                name="username"
                placeholder="Username"
                required
                value={loginData.username}
                onChange={handleLoginChange}
              />
            </div>
            <div className="field">
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                value={loginData.password}
                onChange={handleLoginChange}
              />
            </div>
            <div className="field">
              <select
                name="role"
                value={loginData.role}
                onChange={handleLoginChange}
              >
                <option value="ROLE_USER">User</option>
                <option value="ROLE_ADMIN">Admin</option>
              </select>
            </div>
            <div className="pass-link">
              <a href="#">Forgot password?</a>
            </div>
            <div className="field btn">
              <div className="btn-layer"></div>
              <input type="submit" value="Login" />
            </div>
            <div className="signup-link">
              Not a member?{" "}
              <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(false); }}>
                Signup now
              </a>
            </div>
          </form>

          {/* SIGNUP FORM */}
          <form className="signup" onSubmit={handleSignupSubmit}>
            <div className="field">
              <input
                type="text"
                name="username"
                placeholder="Username"
                required
                value={signupData.username}
                onChange={handleSignupChange}
              />
            </div>
            <div className="field">
              <input
                type="password"
                name="password"
                placeholder="Password"
                required
                value={signupData.password}
                onChange={handleSignupChange}
              />
            </div>
            <div className="field">
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                required
                value={signupData.confirmPassword}
                onChange={handleSignupChange}
              />
            </div>
            <div className="field">
              <select
                name="role"
                value={signupData.role}
                onChange={handleSignupChange}
              >
                <option value="ROLE_USER">User</option>
                <option value="ROLE_ADMIN">Admin</option>
              </select>
            </div>
            <div className="field btn">
              <div className="btn-layer"></div>
              <input type="submit" value="Signup" />
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Wrap AuthPage inside Router so it can redirect itself
const AuthForm = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
};

export default AuthForm;
