import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const username = localStorage.getItem("username");
    if (username) {
      navigate("/predict", { replace: true });
    }
  }, [navigate]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const { username, password } = form;
    if (!username || !password) {
      alert("❗ Please fill all fields");
      return;
    }

    try {
      await axios.post('http://127.0.0.1:5000/register', form);
      alert("✅ Registered successfully! Please login.");
      navigate("/login", { replace: true });
    } catch (err) {
      alert("❌ Registration failed: " + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div className="register-page">
      <div className="bg-animation"></div>
      <div className="card-container">
        <div className="card-3d">
          <div className="card-inner">
            <h2 className="title">📝 Create Account</h2>

            <div className="input-group">
              <input
                type="text"
                name="username"
                className="modern-input"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                autoComplete="off"
              />
              <span className="input-icon">👤</span>
            </div>

            <div className="input-group password-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="modern-input password-input"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                autoComplete="off"
              />
              <span className="input-icon">🔒</span>
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            <button onClick={handleSubmit} className="register-btn">
              <span className="btn-text">Register</span>
              <span className="btn-glow"></span>
            </button>

            <p className="footer-text">
              Already have an account?{" "}
              <Link to="/login" className="login-link">Login here</Link>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .register-page {
          min-height: 100vh;
          width: 100%;
          background: #050505;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Segoe UI', 'Poppins', system-ui, -apple-system, sans-serif;
          position: relative;
          overflow-x: hidden;
        }

        /* Animated 3D moving gradient background */
        .bg-animation {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 20% 30%, #0a0a0a, #000000);
          z-index: 0;
        }

        .bg-animation::before {
          content: '';
          position: absolute;
          width: 200%;
          height: 200%;
          top: -50%;
          left: -50%;
          background: radial-gradient(circle, rgba(30,30,60,0.4) 0%, rgba(0,0,0,0) 70%);
          animation: rotateBg 24s linear infinite;
          pointer-events: none;
        }

        @keyframes rotateBg {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .card-container {
          perspective: 1200px;
          width: 100%;
          max-width: 480px;
          margin: 2rem;
          z-index: 2;
          position: relative;
        }

        /* 3D card with hover animation and transition */
        .card-3d {
          background: rgba(12, 12, 18, 0.85);
          backdrop-filter: blur(12px);
          border-radius: 42px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 30px 50px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05);
          transition: all 0.45s cubic-bezier(0.2, 0.9, 0.4, 1.1);
          transform-style: preserve-3d;
          transform: translateZ(0) rotateX(0deg) rotateY(0deg);
        }

        .card-3d:hover {
          transform: translateY(-12px) rotateX(3deg) rotateY(3deg) scale(1.02);
          box-shadow: 0 40px 65px rgba(0, 0, 0, 0.8), 0 0 0 2px rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.25);
        }

        .card-inner {
          padding: 42px 36px;
          transition: all 0.3s ease;
        }

        .title {
          text-align: center;
          color: #ffffff;
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 32px;
          letter-spacing: -0.3px;
          background: linear-gradient(135deg, #ffffff, #b0b3ff);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          text-shadow: 0 2px 5px rgba(0,0,0,0.2);
        }

        .input-group {
          position: relative;
          margin-bottom: 28px;
          width: 100%;
        }

        .modern-input {
          width: 100%;
          background: rgba(20, 20, 30, 0.9);
          border: 1.5px solid rgba(255, 255, 255, 0.15);
          border-radius: 28px;
          padding: 16px 48px 16px 48px;
          font-size: 1rem;
          color: #ffffff;
          font-weight: 500;
          transition: all 0.3s ease;
          outline: none;
          letter-spacing: 0.3px;
        }

        .modern-input:focus {
          border-color: #6c63ff;
          box-shadow: 0 0 18px rgba(108, 99, 255, 0.4);
          transform: scale(1.01);
          background: rgba(25, 25, 38, 0.95);
        }

        .modern-input::placeholder {
          color: rgba(255, 255, 255, 0.5);
          font-weight: 400;
        }

        .input-icon {
          position: absolute;
          left: 18px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.65);
          pointer-events: none;
          transition: all 0.2s;
        }

        .password-group .toggle-password {
          position: absolute;
          right: 18px;
          top: 50%;
          transform: translateY(-50%);
          background: transparent;
          border: none;
          cursor: pointer;
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.7);
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          backdrop-filter: blur(4px);
          border-radius: 50%;
          width: 32px;
          height: 32px;
        }

        .password-group .toggle-password:hover {
          color: #ffffff;
          transform: translateY(-50%) scale(1.1);
          background: rgba(255,255,255,0.1);
        }

        .register-btn {
          width: 100%;
          background: linear-gradient(105deg, #3a2bff, #6c63ff);
          border: none;
          border-radius: 48px;
          padding: 14px 0;
          font-size: 1.1rem;
          font-weight: 700;
          color: white;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.2);
          margin-top: 12px;
          box-shadow: 0 6px 14px rgba(108, 99, 255, 0.3);
        }

        .register-btn:hover {
          transform: translateY(-4px) scale(1.01);
          box-shadow: 0 18px 28px -8px rgba(108, 99, 255, 0.5);
          background: linear-gradient(105deg, #4c3eff, #7a73ff);
        }

        .register-btn:active {
          transform: translateY(2px) scale(0.98);
        }

        .btn-text {
          position: relative;
          z-index: 2;
          letter-spacing: 0.5px;
        }

        .btn-glow {
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
          pointer-events: none;
        }

        .register-btn:hover .btn-glow {
          left: 100%;
        }

        .footer-text {
          text-align: center;
          margin-top: 32px;
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.95rem;
          font-weight: 500;
          transition: all 0.2s;
        }

        .login-link {
          color: #b0aaff;
          text-decoration: none;
          font-weight: 700;
          margin-left: 5px;
          transition: all 0.2s ease;
          border-bottom: 1px dashed rgba(176, 170, 255, 0.4);
        }

        .login-link:hover {
          color: #ffffff;
          border-bottom-color: #ffffff;
          text-shadow: 0 0 6px rgba(176,170,255,0.8);
        }

        /* Responsive Design */
        @media (max-width: 560px) {
          .card-container {
            margin: 1.2rem;
          }
          .card-inner {
            padding: 32px 24px;
          }
          .title {
            font-size: 1.7rem;
            margin-bottom: 28px;
          }
          .modern-input {
            padding: 14px 42px 14px 44px;
            font-size: 0.9rem;
          }
          .register-btn {
            padding: 12px 0;
            font-size: 1rem;
          }
          .footer-text {
            font-size: 0.85rem;
          }
          .input-icon {
            font-size: 1rem;
            left: 15px;
          }
        }

        @media (max-width: 380px) {
          .card-inner {
            padding: 26px 18px;
          }
          .modern-input {
            padding: 12px 40px 12px 42px;
          }
          .title {
            font-size: 1.5rem;
          }
        }

        /* additional 3D lift + animation on load */
        .card-3d {
          animation: cardFloatIn 0.7s cubic-bezier(0.2, 0.9, 0.3, 1.1) forwards;
          opacity: 0;
          transform: translateY(40px) rotateX(5deg);
        }

        @keyframes cardFloatIn {
          0% {
            opacity: 0;
            transform: translateY(40px) rotateX(8deg);
          }
          100% {
            opacity: 1;
            transform: translateY(0) rotateX(0deg);
          }
        }

        /* input focus transition effect */
        .modern-input:focus + .input-icon {
          color: #b0aaff;
          transform: translateY(-50%) scale(1.1);
        }

        /* smooth ring for accessibility */
        .register-btn:focus-visible,
        .modern-input:focus-visible,
        .toggle-password:focus-visible {
          outline: 2px solid #b0aaff;
          outline-offset: 3px;
        }
      `}</style>
    </div>
  );
}

export default Register;