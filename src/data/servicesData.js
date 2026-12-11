const servicesData = [
  {
    id: '1',
    name: 'Paris City Tour',
    type: 'Tour',
    description: 'Explore the beautiful city of Paris with guided tours to Eiffel Tower, Louvre Museum, and more.',
    price: 299,
    duration: '3 Days',
    location: 'Paris, France',
    rating: 4.8,
    image: 'https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Seine River Cruise'],
    availability: true
  },
  {
    id: '2',
    name: 'Bali Beach Resort',
    type: 'Hotel',
    description: 'Luxury beachfront resort in Bali with stunning ocean views, spa, and world-class amenities.',
    price: 450,
    duration: '5 Days',
    location: 'Bali, Indonesia',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/1450363/pexels-photo-1450363.jpeg',
    highlights: ['Private Beach', 'Infinity Pool', 'Spa Services'],
    availability: true
  },
  {
    id: '3',
    name: 'Tokyo Express',
    type: 'Flight',
    description: 'Direct flight from New York to Tokyo with premium comfort and excellent service.',
    price: 899,
    duration: '14 Hours',
    location: 'Tokyo, Japan',
    rating: 4.7,
    image: 'https://images.pexels.com/photos/2033343/pexels-photo-2033343.jpeg',
    highlights: ['Premium Economy', 'In-flight Entertainment', 'Meals Included'],
    availability: true
  },
  {
    id: '4',
    name: 'Swiss Alps Adventure',
    type: 'Tour',
    description: 'Thrilling mountain adventure with skiing, snowboarding, and breathtaking alpine views.',
    price: 650,
    duration: '7 Days',
    location: 'Swiss Alps, Switzerland',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/1061623/pexels-photo-1061623.jpeg',
    highlights: ['Skiing', 'Mountain Hiking', 'Cable Car Rides'],
    availability: true
  },
  {
    id: '5',
    name: 'Dubai Luxury Hotel',
    type: 'Hotel',
    description: '5-star hotel in downtown Dubai with panoramic views of Burj Khalifa and world-class dining.',
    price: 550,
    duration: '4 Days',
    location: 'Dubai, UAE',
    rating: 4.8,
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg',
    highlights: ['Burj Khalifa View', 'Rooftop Pool', 'Fine Dining'],
    availability: true
  },
  {
    id: '6',
    name: 'London to Edinburgh Train',
    type: 'Train',
    description: 'Scenic train journey through the British countryside from London to Edinburgh.',
    price: 120,
    duration: '5 Hours',
    location: 'United Kingdom',
    rating: 4.6,
    image: 'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg',
    highlights: ['Scenic Route', 'Comfortable Seating', 'WiFi Available'],
    availability: true
  },
  {
    id: '7',
    name: 'Maldives Island Getaway',
    type: 'Tour',
    description: 'Tropical paradise experience with crystal-clear waters, coral reefs, and luxury overwater villas.',
    price: 1200,
    duration: '6 Days',
    location: 'Maldives',
    rating: 5.0,
    image: 'https://images.pexels.com/photos/1287460/pexels-photo-1287460.jpeg',
    highlights: ['Overwater Villas', 'Snorkeling', 'Private Beach'],
    availability: true
  },
  {
    id: '8',
    name: 'New York City Pass',
    type: 'Tour',
    description: 'All-access pass to NYC top attractions including Statue of Liberty, Empire State Building, and more.',
    price: 180,
    duration: '2 Days',
    location: 'New York, USA',
    rating: 4.7,
    image: 'https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg',
    highlights: ['Multiple Attractions', 'Skip the Line', 'Guided Tours'],
    availability: true
  },
  {
    id: '9',
    name: 'Barcelona Beach Hotel',
    type: 'Hotel',
    description: 'Modern beachfront hotel near Las Ramblas with rooftop terrace and Mediterranean cuisine.',
    price: 320,
    duration: '4 Days',
    location: 'Barcelona, Spain',
    rating: 4.6,
    image: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg',
    highlights: ['Beach Access', 'Rooftop Bar', 'City Center'],
    availability: true
  },
  {
    id: '10',
    name: 'Sydney Harbour Cruise',
    type: 'Tour',
    description: 'Luxury cruise around Sydney Harbour with views of Opera House and Harbour Bridge.',
    price: 95,
    duration: '3 Hours',
    location: 'Sydney, Australia',
    rating: 4.8,
    image: 'https://images.pexels.com/photos/995765/pexels-photo-995765.jpeg',
    highlights: ['Opera House View', 'Dinner Cruise', 'Live Entertainment'],
    availability: true
  },
  {
    id: '11',
    name: 'Rome Historical Tour',
    type: 'Tour',
    description: 'Walk through ancient history visiting Colosseum, Roman Forum, and Vatican City.',
    price: 220,
    duration: '3 Days',
    location: 'Rome, Italy',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/2064827/pexels-photo-2064827.jpeg',
    highlights: ['Colosseum', 'Vatican Museum', 'Roman Forum'],
    availability: true
  },
  {
    id: '12',
    name: 'Singapore Airlines First Class',
    type: 'Flight',
    description: 'Premium first-class experience with private suites and gourmet dining.',
    price: 1500,
    duration: '18 Hours',
    location: 'Singapore',
    rating: 5.0,
    image: 'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg',
    highlights: ['Private Suite', 'Gourmet Meals', 'Premium Lounge Access'],
    availability: true
  }
];

export const getServiceById = (id) => {
  return servicesData.find(service => service.id === id);
};

export const getServicesByType = (type) => {
  return servicesData.filter(service => service.type === type);
};

export const searchServices = (query) => {
  const lowerQuery = query.toLowerCase();
  return servicesData.filter(service =>
    service.name.toLowerCase().includes(lowerQuery) ||
    service.description.toLowerCase().includes(lowerQuery) ||
    service.location.toLowerCase().includes(lowerQuery) ||
    service.type.toLowerCase().includes(lowerQuery)
  );
};

export default servicesData;
