import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import './App.css';

// Định nghĩa kiểu dữ liệu cho Layout
interface LayoutProps {
  title: string;
  children: React.ReactNode;
  showBack?: boolean;
}

// --- Các Thành phần giao diện dùng chung ---
const Layout: React.FC<LayoutProps> = ({ title, children, showBack }) => {
  const navigate = useNavigate();
  return (
    <div className="mobile-container">
      <div className="header">
        {showBack && <button onClick={() => navigate(-1)} className="back-btn">←</button>}
        <span className="header-title">{title}</span>
      </div>
      <div className="content">{children}</div>
    </div>
  );
};

// --- Màn hình Home ---
const Home = () => {
  const navigate = useNavigate();
  return (
    <Layout title="Home">
      <div className="center-items">
        <button className="btn-primary" onClick={() => navigate('/login')}>Login</button>
        <button className="btn-primary" onClick={() => navigate('/register')}>Register</button>
      </div>
    </Layout>
  );
};

// --- Màn hình Login ---
const Login = () => {
  const navigate = useNavigate();
  return (
    <Layout title="Login" showBack>
      <div className="form-group">
        <label>Email</label>
        <input type="email" placeholder="Enter your email address" />
        <label>Password</label>
        <input type="password" placeholder="Enter your password" />
        <button className="btn-signin" onClick={() => navigate('/profile', { state: { msg: 'Successfully logged in' } })}>
          Sign in
        </button>
      </div>
    </Layout>
  );
};

// --- Màn hình Register ---
const Register = () => {
  const navigate = useNavigate();
  return (
    <Layout title="Register" showBack>
      <div className="form-group">
        <label>Email</label>
        <input type="email" placeholder="Enter your email address" />
        <label>Password</label>
        <input type="password" placeholder="Enter your password" />
        <label>Confirm Password</label>
        <input type="password" placeholder="Enter your password again" />
        <button className="btn-signin" onClick={() => navigate('/profile', { state: { msg: 'Successfully registered and logged in' } })}>
          Sign up
        </button>
      </div>
    </Layout>
  );
};

// --- Màn hình Profile ---
const Profile = () => {
  const location = useLocation();
  // Lấy message từ state được truyền sang
  const message = (location.state as { msg?: string })?.msg || "Welcome";
  
  return (
    <Layout title="Profile" showBack>
      <div className="center-items">
        <p className="success-text">{message}</p>
      </div>
    </Layout>
  );
};

// --- App chính ---
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}