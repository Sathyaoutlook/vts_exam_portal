import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterForm = ({ onBackToLogin }) => {
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('');
  const [onlineOffline, setOnlineOffline] = useState('');
  const [message, setMessage] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setMessage('');

    if (!registerEmail || !registerPassword || !confirmPassword || !role) {
      setMessage('Please fill in all required fields.');
      return;
    }

    if (registerPassword !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    if (role === 'Trainee' && !onlineOffline) {
      setMessage('Please select online or offline for Trainee role.');
      return;
    }

    const storedUsers = localStorage.getItem('registeredUsers');
    let users = storedUsers ? JSON.parse(storedUsers) : [];

    if (users.some(user => user.email === registerEmail)) {
      setMessage('User with this email already exists.');
      return;
    }

    const newUser = {
      email: registerEmail,
      password: registerPassword,
      role: role,
      onlineOffline: role === 'Trainee' ? onlineOffline : undefined,
    };

    users.push(newUser);
    localStorage.setItem('registeredUsers', JSON.stringify(users));

    setMessage('Registration successful! You can now log in.');
    setTimeout(() => onBackToLogin(), 1500);
  };

  return (
    <div className="card p-4 rounded-lg login-card">
      <div className="card-body">
        <h2 className="card-title text-center mb-4 login-title">Register</h2>
        <form onSubmit={handleRegister}>
          {message && (
            <div className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'} mb-3`}>
              {message}
            </div>
          )}

          <div className="mb-3">
            <label htmlFor="registerEmailInput" className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control rounded-md"
              id="registerEmailInput"
              placeholder="Enter your Email Id"
              value={registerEmail}
              onChange={(e) => setRegisterEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="registerPasswordInput" className="form-label">Password</label>
            <input
              type="password"
              className="form-control rounded-md"
              id="registerPasswordInput"
              placeholder="Enter your Password"
              value={registerPassword}
              onChange={(e) => setRegisterPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPasswordInput" className="form-label">Confirm Password</label>
            <input
              type="password"
              className="form-control rounded-md"
              id="confirmPasswordInput"
              placeholder="Confirm your Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="roleSelect" className="form-label">Select Role</label>
            <select
              className="form-select rounded-md"
              id="roleSelect"
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                if (e.target.value !== 'Trainee') setOnlineOffline('');
              }}
              required
            >
              <option value="">-- Select Role --</option>
              <option value="Admin">Admin</option>
              <option value="Trainee">Trainee</option>
              <option value="Trainer">Trainer</option>
            </select>
          </div>

          {role === 'Trainee' && (
            <div className="mb-4">
              <label htmlFor="onlineOfflineSelect" className="form-label">Online/Offline</label>
              <select
                className="form-select rounded-md"
                id="onlineOfflineSelect"
                value={onlineOffline}
                onChange={(e) => setOnlineOffline(e.target.value)}
                required
              >
                <option value="">-- Select Option --</option>
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>
          )}

          <div className="d-grid mb-3">
            <button type="submit" className="btn btn-custom-green rounded-md py-2">
              Register
            </button>
          </div>

          <div className="text-center">
            <a href="#" onClick={onBackToLogin} className="btn btn-link btn-sm rounded-md py-2 back-to-login-link">
              Back to Login
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showLoginForm, setShowLoginForm] = useState(true);
  const [loginMessage, setLoginMessage] = useState('');
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const drawBackground = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = 'rgba(5, 55, 72, 0.4)';
    ctx.lineWidth = 0.8;

    const points = [];
    const numPoints = 100;
    for (let i = 0; i < numPoints; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    const drawLines = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < numPoints; i++) {
        const p1 = points[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        for (let j = i + 1; j < numPoints; j++) {
          const p2 = points[j];
          const distance = Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));

          if (distance < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawLines);
    };

    drawLines();
  };

  useEffect(() => {
    drawBackground();
    window.addEventListener('resize', drawBackground);
    return () => window.removeEventListener('resize', drawBackground);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginMessage('');

    const storedUsers = localStorage.getItem('registeredUsers');
    const users = storedUsers ? JSON.parse(storedUsers) : [];

    const foundUser = users.find(user => user.email === email && user.password === password);

    if (foundUser) {
      setLoginMessage('Login successful! Redirecting to Manager...');
      localStorage.setItem('currentUser', JSON.stringify({
        email: foundUser.email,
        role: foundUser.role
      }));
      setTimeout(() => {
        navigate('/Manager');
      }, 1500);
    } else {
      setLoginMessage('Invalid email or password.');
    }
  };

  return (
    <div className="login-container">
      <canvas ref={canvasRef} className="background-canvas"></canvas>
      
      <div className="form-container">
        {showLoginForm ? (
          <div className="card p-4 rounded-lg login-card">
            <div className="card-body">
              <h2 className="card-title text-center mb-4 login-title">Login</h2>
              <form onSubmit={handleLogin}>
                {loginMessage && (
                  <div className={`alert ${loginMessage.includes('successful') ? 'alert-success' : 'alert-danger'} mb-3`}>
                    {loginMessage}
                  </div>
                )}

                <div className="mb-3">
                  <label htmlFor="emailInput" className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control rounded-md"
                    id="emailInput"
                    placeholder="Enter your Email Id"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="passwordInput" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control rounded-md"
                    id="passwordInput"
                    placeholder="Enter your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="d-grid mb-3">
                  <button type="submit" className="btn btn-custom-green rounded-md py-2">
                    Login
                  </button>
                </div>

                <div className="d-grid mt-2">
                  <a href="#" onClick={(e) => { e.preventDefault(); setShowLoginForm(false); }} 
                    className="btn btn-outline-secondary btn-sm rounded-md py-2 register-link-btn">
                    Register
                  </a>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <RegisterForm onBackToLogin={() => setShowLoginForm(true)} />
        )}
      </div>

      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
        crossOrigin="anonymous"
      />
      
      <style jsx>{`
        .login-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          font-family: 'Inter', sans-serif;
        }
        
        .background-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          background-color: #f0f8ff;
        }
        
        .form-container {
          position: absolute;
          top: -50px;
          right: -300px;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          z-index: 1;
        }
        
        .login-card {
          max-width: 400px;
          width: 100%;
          border: none;
          background-color: transparent;
        }
        
        .btn-custom-green {
          background-color: #a8e67a;
          border-color: #a8e67a;
          color: #333;
          font-weight: bold;
          transition: background-color 0.3s ease;
        }
        
        .btn-custom-green:hover {
          background-color: #92d465;
          border-color: #92d465;
          color: #333;
        }
        
        .login-title {
          font-size: 2rem;
          font-weight: 600;
          color: #333;
        }
        
        .rounded-md {
          border-radius: 0.5rem !important;
        }
        
        .register-link-btn {
          font-size: 0.9rem;
          font-weight: bold;
          border-width: 2px;
        }
        
        .back-to-login-link {
          font-size: 0.9rem;
          font-weight: bold;
          color: #007bff;
        }
        
        .back-to-login-link:hover {
          text-decoration: underline;
        }
        
        @media (max-width: 768px) {
          .form-container {
            left: 0;
            right: 0;
            padding: 20px;
            justify-content: center;
          }
          
          .login-card {
            max-width: 100%;
          }
        }

        @media (min-width: 1200px) {
          .form-container {
            left: 150px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;