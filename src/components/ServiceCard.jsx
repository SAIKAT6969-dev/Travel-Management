import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Star } from 'lucide-react';

function ServiceCard({ service }) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/booking', { state: { service } });
  };

  return (
    <div className="service-card">
      <div className="service-image">
        <img src={service.image} alt={service.name} />
        <span className="service-badge">{service.type}</span>
      </div>

      <div className="service-content">
        <h3 className="service-title">{service.name}</h3>

        <div className="service-meta">
          <div className="meta-item">
            <MapPin size={16} />
            <span>{service.location}</span>
          </div>
          <div className="meta-item">
            <Clock size={16} />
            <span>{service.duration}</span>
          </div>
          <div className="meta-item">
            <Star size={16} />
            <span>{service.rating}</span>
          </div>
        </div>

        <p className="service-description">{service.description}</p>

        <div className="service-highlights">
          {service.highlights.slice(0, 3).map((highlight, index) => (
            <span key={index} className="highlight-tag">{highlight}</span>
          ))}
        </div>

        <div className="service-footer">
          <div className="service-price">
            <span className="price-label">From</span>
            <span className="price-amount">${service.price}</span>
          </div>

          {service.availability ? (
            <button onClick={handleBookNow} className="btn btn-primary">
              Book Now
            </button>
          ) : (
            <button className="btn btn-disabled" disabled>
              Sold Out
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
