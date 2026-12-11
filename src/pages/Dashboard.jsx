import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import authService from '../services/authService';
import bookingService from '../services/bookingService';
import { User, Calendar, CreditCard, Search, MapPin } from 'lucide-react';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    confirmedBookings: 0,
    pendingBookings: 0,
    totalSpent: 0
  });

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);

    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const userBookings = await bookingService.getUserBookings();
      setBookings(userBookings);

      const totalBookings = userBookings.length;
      const confirmedBookings = userBookings.filter(b => b.status === 'confirmed').length;
      const pendingBookings = userBookings.filter(b => b.status === 'pending').length;
      const totalSpent = userBookings
        .filter(b => b.paymentStatus === 'paid')
        .reduce((sum, b) => sum + b.servicePrice, 0);

      setStats({
        totalBookings,
        confirmedBookings,
        pendingBookings,
        totalSpent
      });
    } catch (error) {
      console.error('Error loading bookings:', error);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user?.name}!</h1>
          <p>Manage your bookings and explore new travel destinations</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Calendar />
          </div>
          <div className="stat-content">
            <h3>{stats.totalBookings}</h3>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon success">
            <MapPin />
          </div>
          <div className="stat-content">
            <h3>{stats.confirmedBookings}</h3>
            <p>Confirmed Trips</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon warning">
            <Calendar />
          </div>
          <div className="stat-content">
            <h3>{stats.pendingBookings}</h3>
            <p>Pending Bookings</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon primary">
            <CreditCard />
          </div>
          <div className="stat-content">
            <h3>${stats.totalSpent}</h3>
            <p>Total Spent</p>
          </div>
        </div>
      </div>

      <div className="dashboard-actions">
        <Link to="/search" className="action-card">
          <Search size={32} />
          <h3>Search Services</h3>
          <p>Discover amazing travel experiences</p>
        </Link>

        <Link to="/bookings" className="action-card">
          <Calendar size={32} />
          <h3>My Bookings</h3>
          <p>View and manage your bookings</p>
        </Link>

        <Link to="/search" className="action-card">
          <User size={32} />
          <h3>Profile</h3>
          <p>Update your account details</p>
        </Link> 
      </div>

      <div className="recent-bookings">
        <h2>Recent Bookings</h2>
        {bookings.length > 0 ? (
          <div className="bookings-list">
            {bookings.slice(0, 3).map(booking => (
              <div key={booking.id} className="booking-item">
                <div className="booking-info">
                  <h4>{booking.serviceName}</h4>
                  <p className="booking-date">
                    Booked on: {new Date(booking.bookingDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="booking-status">
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status}
                  </span>
                  <span className="booking-price">${booking.servicePrice}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No bookings yet. Start exploring services!</p>
            <Link to="/search" className="btn btn-primary">
              Browse Services
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
