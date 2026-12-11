import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h3>About TripMate</h3>
          <p>
            Your trusted partner for travel bookings and unforgettable experiences
            around the world.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/search">Search Services</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link> 
            </li>
            <li>
              <Link to="/terms">Terms & Conditions</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: saikatmaji911@gmail.com</p>
          <p>Phone: +91 6297649602</p>
          <p>Address: Santa,Asansol,paschim bardhaman,west bengal-713325 </p>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#" aria-label="Facebook">Facebook</a>
            <a href="#" aria-label="Twitter">Twitter</a>
            <a href="#" aria-label="Instagram">Instagram</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 TripMate. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
