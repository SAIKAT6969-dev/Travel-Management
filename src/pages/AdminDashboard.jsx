import { useState, useEffect } from 'react';
import authService from '../services/authService';
import bookingService from '../services/bookingService';
import { Users, Calendar, DollarSign, TrendingUp, Search } from 'lucide-react';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalBookings: 0,
    totalRevenue: 0,
    confirmedBookings: 0
  });
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allUsers = authService.getAllUsers().filter(u => u.role !== 'admin');
    const allBookings = bookingService.getAllBookings();

    setUsers(allUsers);
    setBookings(allBookings);

    const totalRevenue = allBookings
      .filter(b => b.paymentStatus === 'paid')
      .reduce((sum, b) => sum + b.servicePrice, 0);

    const confirmedBookings = allBookings.filter(b => b.status === 'confirmed').length;

    setStats({
      totalUsers: allUsers.length,
      totalBookings: allBookings.length,
      totalRevenue,
      confirmedBookings
    });
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBookings = bookings.filter(booking =>
    booking.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.userEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage users, bookings, and monitor system statistics</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon primary">
            <Users />
          </div>
          <div className="stat-content">
            <h3>{stats.totalUsers}</h3>
            <p>Total Users</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon success">
            <Calendar />
          </div>
          <div className="stat-content">
            <h3>{stats.totalBookings}</h3>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon warning">
            <TrendingUp />
          </div>
          <div className="stat-content">
            <h3>{stats.confirmedBookings}</h3>
            <p>Confirmed Bookings</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon revenue">
            <DollarSign />
          </div>
          <div className="stat-content">
            <h3>${stats.totalRevenue}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          Users Management
        </button>
        <button
          className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          Bookings Management
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <h2>System Overview</h2>

            <div className="overview-grid">
              <div className="overview-card">
                <h3>Recent Activity</h3>
                <div className="activity-list">
                  {bookings.slice(0, 5).map(booking => (
                    <div key={booking.id} className="activity-item">
                      <div className="activity-icon">
                        <Calendar size={18} />
                      </div>
                      <div className="activity-content">
                        <p className="activity-title">
                          {booking.userName} booked {booking.serviceName}
                        </p>
                        <p className="activity-date">
                          {new Date(booking.bookingDate).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`status-badge ${booking.status}`}>
                        {booking.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overview-card">
                <h3>Revenue Breakdown</h3>
                <div className="revenue-stats">
                  <div className="revenue-item">
                    <span className="revenue-label">Paid Bookings</span>
                    <span className="revenue-value">
                      ${bookings.filter(b => b.paymentStatus === 'paid')
                        .reduce((sum, b) => sum + b.servicePrice, 0)}
                    </span>
                  </div>
                  <div className="revenue-item">
                    <span className="revenue-label">Pending Payments</span>
                    <span className="revenue-value">
                      ${bookings.filter(b => b.paymentStatus === 'pending')
                        .reduce((sum, b) => sum + b.servicePrice, 0)}
                    </span>
                  </div>
                  <div className="revenue-item total">
                    <span className="revenue-label">Total Expected</span>
                    <span className="revenue-value">
                      ${bookings.reduce((sum, b) => sum + b.servicePrice, 0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-section">
            <div className="section-header">
              <h2>User Management</h2>
              <div className="search-bar">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search users by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined Date</th>
                    <th>Bookings</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <span className="role-badge">{user.role}</span>
                      </td>
                      <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                      <td>
                        {bookings.filter(b => b.userId === user.id).length}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="bookings-section">
            <div className="section-header">
              <h2>Bookings Management</h2>
              <div className="search-bar">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div className="table-container">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>User</th>
                    <th>Service</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Booking Date</th>
                    <th>Travel Date</th>
                    <th>Status</th>
                    <th>Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(booking => (
                    <tr key={booking.id}>
                      <td>{booking.id}</td>
                      <td>
                        <div className="user-cell">
                          <span className="user-name">{booking.userName}</span>
                          <span className="user-email">{booking.userEmail}</span>
                        </div>
                      </td>
                      <td>{booking.serviceName}</td>
                      <td>
                        <span className="type-badge">{booking.serviceType}</span>
                      </td>
                      <td className="amount-cell">${booking.servicePrice}</td>
                      <td>{new Date(booking.bookingDate).toLocaleDateString()}</td>
                      <td>{new Date(booking.travelDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge ${booking.status}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td>
                        <span className={`payment-badge ${booking.paymentStatus}`}>
                          {booking.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
