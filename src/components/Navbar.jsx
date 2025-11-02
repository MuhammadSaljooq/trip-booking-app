import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <span className="brand-icon">✈️</span>
            TripBooking
          </Link>
          
          <div className="navbar-links">
            <Link to="/trips">Trips</Link>
            {isAuthenticated ? (
              <>
                <Link to="/bookings">My Bookings</Link>
                <span className="navbar-user">Welcome, {user?.name}</span>
                <button onClick={handleLogout} className="btn btn-secondary btn-small">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-secondary btn-small">Login</Link>
                <Link to="/register" className="btn btn-primary btn-small">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


