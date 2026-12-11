import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import bookingService from '../services/bookingService';
import { Calendar, MapPin, DollarSign, AlertCircle, CheckCircle, Clock } from 'lucide-react';

function ViewBookings() {
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(location.state?.message || '');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadBookings();
  }, []);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(''), 5000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const loadBookings = async () => {
    setLoading(true);
    try {
      const userBookings = await bookingService.getUserBookings();
      setBookings(userBookings.sort((a, b) =>
        new Date(b.bookingDate) - new Date(a.bookingDate)
      ));
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await bookingService.cancelBooking(bookingId);
      loadBookings();
      setMessage('Booking cancelled successfully');
    } catch (error) {
      console.error('Error cancelling booking:', error);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle size={20} />;
      case 'pending':
        return <Clock size={20} />;
      case 'cancelled':
        return <AlertCircle size={20} />;
      default:
        return <Clock size={20} />;
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  return (
    <div className="bookings-container">
      <div className="bookings-header">
        <h1>My Bookings</h1>
        <p>View and manage all your travel bookings</p>
      </div>

      {message && (
        <div className="success-message">
          <CheckCircle size={20} />
          <span>{message}</span>
        </div>
      )}

      <div className="bookings-filters">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Bookings ({bookings.length})
        </button>
        <button
          className={`filter-btn ${filter === 'confirmed' ? 'active' : ''}`}
          onClick={() => setFilter('confirmed')}
        >
          Confirmed ({bookings.filter(b => b.status === 'confirmed').length})
        </button>
        <button
          className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending ({bookings.filter(b => b.status === 'pending').length})
        </button>
        <button
          className={`filter-btn ${filter === 'cancelled' ? 'active' : ''}`}
          onClick={() => setFilter('cancelled')}
        >
          Cancelled ({bookings.filter(b => b.status === 'cancelled').length})
        </button>
      </div>

      {loading ? (
        <div className="loading-state">
          <p>Loading your bookings...</p>
        </div>
      ) : filteredBookings.length > 0 ? (
        <div className="bookings-list">
          {filteredBookings.map(booking => (
            <div key={booking.id} className="booking-card">
              <div className="booking-card-header">
                <div>
                  <h3>{booking.serviceName}</h3>
                  <span className="service-type-badge">{booking.serviceType}</span>
                </div>
                <div className={`status-badge ${booking.status}`}>
                  {getStatusIcon(booking.status)}
                  <span>{booking.status}</span>
                </div>
              </div>

              <div className="booking-card-body">
                <div className="booking-detail">
                  <Calendar size={18} />
                  <div>
                    <span className="detail-label">Booking Date</span>
                    <span className="detail-value">
                      {new Date(booking.bookingDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="booking-detail">
                  <MapPin size={18} />
                  <div>
                    <span className="detail-label">Travel Date</span>
                    <span className="detail-value">
                      {new Date(booking.travelDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="booking-detail">
                  <DollarSign size={18} />
                  <div>
                    <span className="detail-label">Total Amount</span>
                    <span className="detail-value">${booking.servicePrice}</span>
                  </div>
                </div>

                <div className="booking-detail">
                  <CheckCircle size={18} />
                  <div>
                    <span className="detail-label">Payment Status</span>
                    <span className={`payment-badge ${booking.paymentStatus}`}>
                      {booking.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>

              <div className="booking-card-footer">
                <span className="booking-id">Booking ID: {booking.id}</span>
                {booking.status === 'pending' && (
                  <button
                    onClick={() => handleCancelBooking(booking.id)}
                    className="btn btn-danger-small"
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Calendar size={64} />
          <h2>No bookings found</h2>
          <p>
            {filter === 'all'
              ? "You haven't made any bookings yet"
              : `No ${filter} bookings found`}
          </p>
          <a href="/search" className="btn btn-primary">
            Explore Services
          </a>
        </div>
      )}
    </div>
  );
}

export default ViewBookings;
