import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './MyBookings.css';

const MyBookings = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchBookings();
  }, [isAuthenticated, navigate]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/bookings/my-bookings');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading your bookings...</div>;
  }

  return (
    <div className="bookings-page">
      <div className="container">
        <h1 className="page-title">My Bookings</h1>

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <div className="card">
              <p>You don't have any bookings yet.</p>
              <button onClick={() => navigate('/trips')} className="btn btn-primary">
                Browse Trips
              </button>
            </div>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <div key={booking._id} className="booking-card card">
                <div className="booking-header">
                  <img 
                    src={booking.tripDetails?.image || 'https://via.placeholder.com/150'} 
                    alt={booking.tripDetails?.title}
                    className="booking-image"
                  />
                  <div className="booking-info">
                    <h2>{booking.tripDetails?.title}</h2>
                    <p className="booking-destination">{booking.tripDetails?.destination}</p>
                    <span className={`booking-status status-${booking.status}`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
                
                <div className="booking-details">
                  <div className="detail-row">
                    <span className="detail-label">Travelers:</span>
                    <span className="detail-value">{booking.travelers}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Travel Date:</span>
                    <span className="detail-value">
                      {new Date(booking.travelDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Contact:</span>
                    <span className="detail-value">{booking.contactInfo}</span>
                  </div>
                  <div className="detail-row total-row">
                    <span className="detail-label">Total Price:</span>
                    <span className="detail-value">${booking.totalPrice}</span>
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

export default MyBookings;


