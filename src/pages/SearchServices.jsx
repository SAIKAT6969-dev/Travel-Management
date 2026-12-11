import { useState, useEffect } from 'react';
import ServiceCard from '../components/ServiceCard';
import servicesData, { searchServices } from '../data/servicesData';
import { Search, Filter } from 'lucide-react';

function SearchServices() {
  const [services, setServices] = useState(servicesData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  const serviceTypes = ['All', 'Tour', 'Hotel', 'Flight', 'Train'];

  useEffect(() => {
    filterAndSortServices();
  }, [searchQuery, selectedType, sortBy]);

  const filterAndSortServices = () => {
    let filtered = servicesData;

    if (searchQuery.trim()) {
      filtered = searchServices(searchQuery);
    }

    if (selectedType !== 'All') {
      filtered = filtered.filter(service => service.type === selectedType);
    }

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    setServices(filtered);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleTypeFilter = (type) => {
    setSelectedType(type);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  return (
    <div className="search-container">
      <div className="search-header">
        <h1>Discover Your Next Adventure</h1>
        <p>Browse through our curated collection of travel services and experiences</p>
      </div>

      <div className="search-controls">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search destinations, hotels, flights..."
            value={searchQuery}
            onChange={handleSearch}
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <Filter size={18} />
            <span>Filter by type:</span>
            <div className="type-filters">
              {serviceTypes.map(type => (
                <button
                  key={type}
                  className={`filter-btn ${selectedType === type ? 'active' : ''}`}
                  onClick={() => handleTypeFilter(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="sort-group">
            <label htmlFor="sort">Sort by:</label>
            <select id="sort" value={sortBy} onChange={handleSortChange}>
              <option value="name">Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="results-info">
        <p>Showing {services.length} service{services.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="services-grid">
        {services.length > 0 ? (
          services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))
        ) : (
          <div className="no-results">
            <p>No services found matching your criteria</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedType('All');
              }}
              className="btn btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchServices;
