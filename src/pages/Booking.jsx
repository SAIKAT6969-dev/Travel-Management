import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import bookingService from '../services/bookingService';
import { Calendar, MapPin, Clock, Star, AlertCircle, CheckCircle } from 'lucide-react';

function Booking() {
  const location = useLocation();
  const navigate = useNavigate();
  const service = location.state?.service;

  const [travelDate, setTravelDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!service) {
      navigate('/search');
    }

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setTravelDate(tomorrow.toISOString().split('T')[0]);
  }, [service, navigate]);

  const handleConfirmBooking = async () => {
    if (!travelDate) {
      setError('Please select a travel date');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const bookingData = {
        ...service,
        travelDate: travelDate
      };

      const booking = await bookingService.createBooking(bookingData);

      navigate('/payment', { state: { booking } });
    } catch (err) {
      setError(err.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  if (!service) {
    return null;
  }

  return (
    <div className="booking-container">
      <div className="booking-content">
        <div className="booking-header">
          <h1>Confirm Your Booking</h1>
          <p>Review your selection and complete your booking</p>
        </div>

        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        <div className="booking-layout">
          <div className="booking-details">
            <div className="service-preview">
              <img src={service.image} alt={service.name} />
              <div className="service-badge">{service.type}</div>
            </div>

            <div className="service-info">
              <h2>{service.name}</h2>

              <div className="info-grid">
                <div className="info-item">
                  <MapPin size={20} />
                  <div>
                    <span className="info-label">Location</span>
                    <span className="info-value">{service.location}</span>
                  </div>
                </div>

                <div className="info-item">
                  <Clock size={20} />
                  <div>
                    <span className="info-label">Duration</span>
                    <span className="info-value">{service.duration}</span>
                  </div>
                </div>

                <div className="info-item">
                  <Star size={20} />
                  <div>
                    <span className="info-label">Rating</span>
                    <span className="info-value">{service.rating} / 5.0</span>
                  </div>
                </div>
              </div>

              <div className="service-description">
                <h3>Description</h3>
                <p>{service.description}</p>
              </div>

              <div className="service-highlights-box">
                <h3>Highlights</h3>
                <ul>
                  {service.highlights.map((highlight, index) => (
                    <li key={index}>
                      <CheckCircle size={16} />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="booking-form">
            <div className="form-card">
              <h3>Booking Details</h3>

              <div className="form-group">
                <label htmlFor="travelDate">
                  <Calendar size={18} />
                  Select Travel Date
                </label>
                <input
                  type="date"
                  id="travelDate"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="booking-summary">
                <h4>Price Summary</h4>
                <div className="summary-row">
                  <span>Service Price</span>
                  <span>${service.price}</span>
                </div>
                <div className="summary-row">
                  <span>Service Fee</span>
                  <span>$0</span>
                </div>
                <div className="summary-row total">
                  <span>Total Amount</span>
                  <span>${service.price}</span>
                </div>
              </div>

              <button
                onClick={handleConfirmBooking}
                className="btn btn-primary btn-full"
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Proceed to Payment'}
              </button>

              <button
                onClick={() => navigate('/search')}
                className="btn btn-secondary btn-full"
              >
                Back to Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Booking;
