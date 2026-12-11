import authService from './authService';

const BOOKINGS_KEY = 'tripmate_bookings';

const bookingService = {
  createBooking: (serviceData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const currentUser = authService.getCurrentUser();

        if (!currentUser) {
          reject({ message: 'User not authenticated' });
          return;
        }

        const bookings = bookingService.getAllBookings();

        const newBooking = {
          id: Date.now().toString(),
          userId: currentUser.id,
          userName: currentUser.name,
          userEmail: currentUser.email,
          serviceId: serviceData.id,
          serviceName: serviceData.name,
          servicePrice: serviceData.price,
          serviceType: serviceData.type,
          bookingDate: new Date().toISOString(),
          travelDate: serviceData.travelDate || new Date().toISOString(),
          status: 'pending',
          paymentStatus: 'pending'
        };

        bookings.push(newBooking);
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));

        resolve(newBooking);
      }, 500);
    });
  },

  getUserBookings: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const currentUser = authService.getCurrentUser();

        if (!currentUser) {
          resolve([]);
          return;
        }

        const bookings = bookingService.getAllBookings();
        const userBookings = bookings.filter(b => b.userId === currentUser.id);

        resolve(userBookings);
      }, 300);
    });
  },

  getAllBookings: () => {
    const bookings = localStorage.getItem(BOOKINGS_KEY);
    return bookings ? JSON.parse(bookings) : [];
  },

  getBookingById: (bookingId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const bookings = bookingService.getAllBookings();
        const booking = bookings.find(b => b.id === bookingId);

        if (booking) {
          resolve(booking);
        } else {
          reject({ message: 'Booking not found' });
        }
      }, 300);
    });
  },

  updateBookingStatus: (bookingId, status) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const bookings = bookingService.getAllBookings();
        const bookingIndex = bookings.findIndex(b => b.id === bookingId);

        if (bookingIndex !== -1) {
          bookings[bookingIndex].status = status;
          localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
          resolve(bookings[bookingIndex]);
        } else {
          reject({ message: 'Booking not found' });
        }
      }, 300);
    });
  },

  updatePaymentStatus: (bookingId, paymentStatus) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const bookings = bookingService.getAllBookings();
        const bookingIndex = bookings.findIndex(b => b.id === bookingId);

        if (bookingIndex !== -1) {
          bookings[bookingIndex].paymentStatus = paymentStatus;
          bookings[bookingIndex].status = 'confirmed';
          localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
          resolve(bookings[bookingIndex]);
        } else {
          reject({ message: 'Booking not found' });
        }
      }, 300);
    });
  },

  cancelBooking: (bookingId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const bookings = bookingService.getAllBookings();
        const bookingIndex = bookings.findIndex(b => b.id === bookingId);

        if (bookingIndex !== -1) {
          bookings[bookingIndex].status = 'cancelled';
          localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
          resolve(bookings[bookingIndex]);
        } else {
          reject({ message: 'Booking not found' });
        }
      }, 300);
    });
  }
};

export default bookingService;
