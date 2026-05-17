import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  useEffect(() => {
    const username = localStorage.getItem("username");
    if (username) {
      navigate("/predict", { replace: true });
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", form);
      localStorage.setItem("username", res.data.username);
      navigate("/predict", { replace: true }); // ✅ replace = no back to login
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="login-3d-container">
      <div className="login-3d-card-wrapper">
        <div className="login-3d-card">
          <h2 className="login-title">🔐 Welcome Back</h2>

          <form onSubmit={handleLogin}>
            <input
              type="text"
              name="username"
              className="login-input"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              className="login-input"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit" className="login-button">
              Login
            </button>
          </form>

          <p className="login-footer">
            New user? <Link to="/register" className="login-link">Register here</Link>
          </p>
        </div>
      </div>

      {/* Global CSS with black theme, 3D animations and transitions */}
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', 'Poppins', 'Inter', system-ui, -apple-system, sans-serif;
        }

        .login-3d-container {
          min-height: 100vh;
          background: radial-gradient(circle at 20% 30%, #0a0a0a, #000000);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          perspective: 1200px;
          position: relative;
          overflow-x: hidden;
        }

        /* Animated 3D floating particles effect (optional depth) */
        .login-3d-container::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background: radial-gradient(2px 2px at 20% 40%, rgba(255,255,255,0.08), transparent);
          background-size: 40px 40px;
          pointer-events: none;
          animation: subtleMove 20s linear infinite;
        }

        @keyframes subtleMove {
          0% { transform: translateZ(0) scale(1); }
          100% { transform: translateZ(40px) scale(1.05); opacity: 0.6; }
        }

        .login-3d-card-wrapper {
          width: 100%;
          max-width: 460px;
          transform-style: preserve-3d;
          transition: transform 0.2s ease;
        }

        .login-3d-card {
          background: rgba(18, 18, 24, 0.92);
          backdrop-filter: blur(2px);
          border-radius: 2rem;
          padding: 2.5rem 2rem;
          box-shadow: 0 25px 45px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05);
          transition: all 0.4s cubic-bezier(0.2, 0.9, 0.4, 1.1);
          transform: translateZ(0) rotateX(0deg) rotateY(0deg);
          animation: cardFloat 3s ease-in-out infinite;
        }

        /* 3D floating + subtle rotation animation */
        @keyframes cardFloat {
          0% {
            transform: translateY(0px) rotateX(0deg) rotateY(0deg);
          }
          50% {
            transform: translateY(-8px) rotateX(1.5deg) rotateY(1.2deg);
          }
          100% {
            transform: translateY(0px) rotateX(0deg) rotateY(0deg);
          }
        }

        /* 3D tilt on hover — more dramatic interactive 3D effect */
        .login-3d-card:hover {
          animation: none;
          transform: rotateY(6deg) rotateX(3deg) translateY(-10px) translateZ(20px);
          box-shadow: 0 35px 55px -20px rgba(0, 0, 0, 0.9), 0 0 0 1px rgba(255, 255, 255, 0.2);
          transition: transform 0.35s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.3s ease;
        }

        /* title styling */
        .login-title {
          text-align: center;
          font-size: 1.9rem;
          font-weight: 600;
          letter-spacing: -0.3px;
          margin-bottom: 2rem;
          background: linear-gradient(135deg, #ffffff, #c0c4ff);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          text-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
        }

        /* inputs — dark sleek design with white font */
        .login-input {
          width: 100%;
          padding: 1rem 1.2rem;
          font-size: 1rem;
          background: #121218;
          border: 1px solid #2c2f3a;
          border-radius: 1.5rem;
          color: #ffffff;
          margin-bottom: 1.25rem;
          outline: none;
          transition: all 0.25s ease;
          font-weight: 500;
          letter-spacing: 0.3px;
        }

        .login-input::placeholder {
          color: #9ca3af;
          font-weight: 400;
          transition: opacity 0.2s;
        }

        .login-input:focus {
          border-color: #6c63ff;
          box-shadow: 0 0 0 4px rgba(108, 99, 255, 0.2);
          transform: scale(1.01) translateZ(4px);
          background: #0e0e14;
        }

        /* 3D button with transition and depth */
        .login-button {
          width: 100%;
          padding: 1rem;
          background: #ffffff;
          border: none;
          border-radius: 2rem;
          font-size: 1rem;
          font-weight: 600;
          color: #0a0a0a;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.2);
          margin-top: 0.5rem;
          letter-spacing: 0.5px;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
          transform: translateZ(0);
        }

        .login-button:hover {
          background: #f0f0ff;
          transform: translateY(-4px) scale(1.02) translateZ(12px);
          box-shadow: 0 20px 30px -10px rgba(0, 0, 0, 0.5);
        }

        .login-button:active {
          transform: translateY(2px) scale(0.98);
          transition: 0.05s;
        }

        /* footer and link */
        .login-footer {
          margin-top: 2rem;
          text-align: center;
          font-size: 0.9rem;
          color: #e5e7eb;
          font-weight: 500;
        }

        .login-link {
          color: #b0aaff;
          text-decoration: none;
          font-weight: 600;
          margin-left: 0.3rem;
          transition: all 0.2s ease;
          position: relative;
          display: inline-block;
        }

        .login-link:hover {
          color: #ffffff;
          text-shadow: 0 0 5px #b0aaff;
          transform: translateX(2px) translateY(-1px);
        }

        /* Responsive design */
        @media (max-width: 520px) {
          .login-3d-card {
            padding: 2rem 1.5rem;
            border-radius: 1.5rem;
          }
          .login-title {
            font-size: 1.6rem;
          }
          .login-input {
            padding: 0.85rem 1rem;
          }
          .login-button {
            padding: 0.85rem;
          }
          .login-3d-card:hover {
            transform: rotateY(2deg) rotateX(1deg) translateY(-6px);
          }
        }

        @media (max-width: 380px) {
          .login-3d-card {
            padding: 1.5rem 1.2rem;
          }
          .login-title {
            font-size: 1.4rem;
          }
          .login-footer {
            font-size: 0.8rem;
          }
        }

        /* additional 3D depth on focus within form */
        .login-3d-card:focus-within {
          transform: translateZ(8px);
          transition: transform 0.2s;
        }
      `}</style>
    </div>
  );
}

export default LoginPage;