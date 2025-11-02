import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/trips?search=${encodeURIComponent(searchTerm)}`);
  };

  return (
    <div className="home">
      <div className="hero">
        <h1>Your Journey Starts Here</h1>
        <p>Discover amazing destinations and book your perfect trip</p>
        
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search destinations, trips..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        
        <div className="hero-actions">
          <button onClick={() => navigate('/trips')} className="btn btn-primary btn-large">
            Explore All Trips
          </button>
        </div>
      </div>
      
      <div className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🌍</div>
              <h3>Worldwide Destinations</h3>
              <p>Explore trips to amazing places around the globe</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Easy Booking</h3>
              <p>Simple and secure booking process</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Best Prices</h3>
              <p>Competitive prices for unforgettable experiences</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;


