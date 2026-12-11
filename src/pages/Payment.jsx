import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import paymentService from '../services/paymentService';
import { CreditCard, Lock, AlertCircle, CheckCircle } from 'lucide-react';

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const booking = location.state?.booking;

  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!booking) {
      navigate('/search');
    }
  }, [booking, navigate]);

  const handleChange = (e) => {
    let value = e.target.value;

    if (e.target.name === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
      if (value.length > 19) return;
    }

    if (e.target.name === 'expiryDate') {
      value = value.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
      }
      if (value.length > 5) return;
    }

    if (e.target.name === 'cvv') {
      value = value.replace(/\D/g, '');
      if (value.length > 3) return;
    }

    setPaymentData({
      ...paymentData,
      [e.target.name]: value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payment = await paymentService.processPayment({
        bookingId: booking.id,
        amount: booking.servicePrice,
        cardNumber: paymentData.cardNumber.replace(/\s/g, ''),
        cardName: paymentData.cardName,
        expiryDate: paymentData.expiryDate,
        cvv: paymentData.cvv
      });

      setSuccess(true);

      setTimeout(() => {
        navigate('/bookings', {
          state: { message: 'Payment successful! Your booking is confirmed.' }
        });
      }, 3000);
    } catch (err) {
      setError(err.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!booking) {
    return null;
  }

  if (success) {
    return (
      <div className="payment-container">
        <div className="success-container">
          <div className="success-icon">
            <CheckCircle size={64} />
          </div>
          <h1>Payment Successful!</h1>
          <p>Your booking has been confirmed.</p>
          <div className="success-details">
            <p><strong>Booking ID:</strong> {booking.id}</p>
            <p><strong>Service:</strong> {booking.serviceName}</p>
            <p><strong>Amount Paid:</strong> ${booking.servicePrice}</p>
          </div>
          <p className="redirect-message">Redirecting to your bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-container">
      <div className="payment-content">
        <div className="payment-header">
          <Lock size={32} />
          <h1>Secure Payment</h1>
          <p>Complete your payment to confirm your booking</p>
        </div>

        <div className="payment-layout">
          <div className="payment-form-section">
            {error && (
              <div className="error-message">
                <AlertCircle size={20} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="payment-form">
              <div className="form-group">
                <label htmlFor="cardNumber">
                  <CreditCard size={18} />
                  Card Number
                </label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={paymentData.cardNumber}
                  onChange={handleChange}
                  placeholder="1234 5678 9012 3456"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="cardName">
                  Card Holder Name
                </label>
                <input
                  type="text"
                  id="cardName"
                  name="cardName"
                  value={paymentData.cardName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiryDate">
                    Expiry Date
                  </label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    value={paymentData.expiryDate}
                    onChange={handleChange}
                    placeholder="MM/YY"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="cvv">
                    CVV
                  </label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    value={paymentData.cvv}
                    onChange={handleChange}
                    placeholder="123"
                    required
                  />
                </div>
              </div>

              <div className="demo-info">
                <p>For demo purposes, use any 16-digit card number</p>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading}
              >
                {loading ? 'Processing Payment...' : `Pay $${booking.servicePrice}`}
              </button>
            </form>
          </div>

          <div className="payment-summary">
            <h3>Booking Summary</h3>

            <div className="summary-details">
              <div className="summary-item">
                <span className="label">Service:</span>
                <span className="value">{booking.serviceName}</span>
              </div>

              <div className="summary-item">
                <span className="label">Type:</span>
                <span className="value">{booking.serviceType}</span>
              </div>

              <div className="summary-item">
                <span className="label">Booking Date:</span>
                <span className="value">
                  {new Date(booking.bookingDate).toLocaleDateString()}
                </span>
              </div>

              <div className="summary-item">
                <span className="label">Travel Date:</span>
                <span className="value">
                  {new Date(booking.travelDate).toLocaleDateString()}
                </span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-item total">
                <span className="label">Total Amount:</span>
                <span className="value">${booking.servicePrice}</span>
              </div>
            </div>

            <div className="security-badge">
              <Lock size={16} />
              <span>Secure payment processing</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
