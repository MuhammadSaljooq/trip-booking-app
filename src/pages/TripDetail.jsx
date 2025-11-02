import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './TripDetail.css';

const TripDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ travelers: 1, travelDate: '', contactInfo: '' });
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchTrip();
  }, [id]);

  const fetchTrip = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/trips/${id}`);
      setTrip(response.data);
      // Set default travel date to trip start date
      if (response.data.startDate) {
        setBooking(prev => ({ ...prev, travelDate: response.data.startDate }));
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load trip details' });
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const response = await axios.post('/api/bookings', {
        tripId: id,
        travelers: booking.travelers,
        travelDate: booking.travelDate,
        contactInfo: booking.contactInfo
      });

      setMessage({ type: 'success', text: 'Booking confirmed successfully!' });
      setShowBookingForm(false);
      setTimeout(() => {
        navigate('/bookings');
      }, 2000);
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Failed to create booking' 
      });
    }
  };

  if (loading) {
    return <div className="loading">Loading trip details...</div>;
  }

  if (!trip) {
    return <div className="error">Trip not found</div>;
  }

  const totalPrice = trip.price * booking.travelers;

  return (
    <div className="trip-detail-page">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back to Trips
        </button>

        {message.text && (
          <div className={message.type === 'success' ? 'success' : 'error'}>
            {message.text}
          </div>
        )}

        <div className="trip-detail">
          <div className="trip-detail-image">
            <img src={trip.image} alt={trip.title} />
          </div>

          <div className="trip-detail-content">
            <h1>{trip.title}</h1>
            <div className="destination">{trip.destination}</div>
            
            <div className="trip-meta">
              <span className="meta-item">
                <strong>Duration:</strong> {trip.duration} days
              </span>
              <span className="meta-item">
                <strong>Start Date:</strong> {new Date(trip.startDate).toLocaleDateString()}
              </span>
              <span className="meta-item">
                <strong>Price:</strong> ${trip.price} per person
              </span>
            </div>

            <div className="trip-description">
              <h2>About this trip</h2>
              <p>{trip.description}</p>
            </div>

            {trip.includes && trip.includes.length > 0 && (
              <div className="trip-includes">
                <h2>What's Included</h2>
                <ul>
                  {trip.includes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="booking-section">
              {!showBookingForm ? (
                <button 
                  onClick={() => {
                    if (!isAuthenticated) {
                      navigate('/login');
                    } else {
                      setShowBookingForm(true);
                    }
                  }}
                  className="btn btn-primary btn-large"
                >
                  Book Now
                </button>
              ) : (
                <form onSubmit={handleBooking} className="booking-form">
                  <h2>Book Your Trip</h2>
                  
                  <div className="form-group">
                    <label>Number of Travelers</label>
                    <input
                      type="number"
                      min="1"
                      max={trip.maxTravelers || 20}
                      value={booking.travelers}
                      onChange={(e) => setBooking({ ...booking, travelers: parseInt(e.target.value) })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Travel Date</label>
                    <input
                      type="date"
                      value={booking.travelDate}
                      onChange={(e) => setBooking({ ...booking, travelDate: e.target.value })}
                      min={trip.startDate}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Contact Information</label>
                    <input
                      type="text"
                      placeholder="Your phone or email"
                      value={booking.contactInfo}
                      onChange={(e) => setBooking({ ...booking, contactInfo: e.target.value })}
                      required
                    />
                  </div>

                  <div className="booking-summary">
                    <div className="summary-row">
                      <span>Price per person:</span>
                      <span>${trip.price}</span>
                    </div>
                    <div className="summary-row">
                      <span>Number of travelers:</span>
                      <span>{booking.travelers}</span>
                    </div>
                    <div className="summary-row total">
                      <span>Total Price:</span>
                      <span>${totalPrice}</span>
                    </div>
                  </div>

                  <div className="booking-actions">
                    <button type="submit" className="btn btn-primary btn-large">
                      Confirm Booking
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setShowBookingForm(false)}
                      className="btn btn-secondary"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;


