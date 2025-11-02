import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './Trips.css';

const Trips = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchTrips();
  }, []);

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) {
      setSearchTerm(search);
      fetchTrips(search);
    }
  }, [searchParams]);

  const fetchTrips = async (search = '') => {
    try {
      setLoading(true);
      const url = search ? `/api/trips?search=${encodeURIComponent(search)}` : '/api/trips';
      const response = await axios.get(url);
      setTrips(response.data);
    } catch (error) {
      console.error('Error fetching trips:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchTrips(searchTerm);
  };

  if (loading) {
    return <div className="loading">Loading amazing trips...</div>;
  }

  return (
    <div className="trips-page">
      <div className="container">
        <h1 className="page-title">Discover Amazing Trips</h1>
        
        <form onSubmit={handleSearch} className="search-bar">
          <input
            type="text"
            placeholder="Search destinations, trips..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>

        {trips.length === 0 ? (
          <div className="no-results">
            <p>No trips found. Try a different search term.</p>
          </div>
        ) : (
          <div className="trips-grid grid grid-3">
            {trips.map((trip) => (
              <div
                key={trip._id}
                className="trip-card card"
                onClick={() => navigate(`/trips/${trip._id}`)}
              >
                <img src={trip.image} alt={trip.title} />
                <div className="trip-card-content">
                  <h3>{trip.title}</h3>
                  <div className="destination">{trip.destination}</div>
                  <p className="description">{trip.description}</p>
                  <div className="trip-card-footer">
                    <div>
                      <div className="price">${trip.price}</div>
                      <div className="duration">{trip.duration} days</div>
                    </div>
                    <button className="btn btn-primary">View Details</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Trips;


