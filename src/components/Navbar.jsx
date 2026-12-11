import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';
import { Plane } from 'lucide-react';

function Navbar() {
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();
  const isAuthenticated = authService.isAuthenticated();
  const isAdmin = authService.isAdmin();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <Plane size={28} />
          <span>TripMate</span>
        </Link>

        <ul className="nav-menu">
          {isAuthenticated ? (
            <>
              <li>
                <Link to={isAdmin ? "/admin" : "/dashboard"} className="nav-link">
                  {isAdmin ? 'Admin Dashboard' : 'Dashboard'}
                </Link>
              </li>
              {!isAdmin && (
                <>
                  <li>
                    <Link to="/search" className="nav-link">Search Services</Link>
                  </li>
                  <li>
                    <Link to="/bookings" className="nav-link">My Bookings</Link>
                  </li>
                </>
              )}
              {isAdmin && (
                <li>
                  <Link to="/admin/bookings" className="nav-link">All Bookings</Link>
                </li>
              )}
              <li className="nav-user">
                <span className="nav-link">{currentUser?.name}</span>
              </li>
              <li>
                <button onClick={handleLogout} className="btn btn-secondary">
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="btn btn-secondary">Login</Link>
              </li>
              <li>
                <Link to="/signup" className="btn btn-primary">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
