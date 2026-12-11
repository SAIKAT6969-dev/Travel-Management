import bookingService from './bookingService';

const PAYMENTS_KEY = 'tripmate_payments';

const paymentService = {
  processPayment: (paymentData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!paymentData.cardNumber || !paymentData.cardName || !paymentData.expiryDate || !paymentData.cvv) {
          reject({ message: 'Please fill all payment details' });
          return;
        }

        if (paymentData.cardNumber.length < 16) {
          reject({ message: 'Invalid card number' });
          return;
        }

        if (paymentData.cvv.length < 3) {
          reject({ message: 'Invalid CVV' });
          return;
        }

        const payments = paymentService.getAllPayments();

        const newPayment = {
          id: Date.now().toString(),
          bookingId: paymentData.bookingId,
          amount: paymentData.amount,
          cardNumber: '**** **** **** ' + paymentData.cardNumber.slice(-4),
          cardName: paymentData.cardName,
          paymentDate: new Date().toISOString(),
          status: 'success',
          transactionId: 'TXN' + Date.now()
        };

        payments.push(newPayment);
        localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));

        bookingService.updatePaymentStatus(paymentData.bookingId, 'paid');

        resolve(newPayment);
      }, 1500);
    });
  },

  getAllPayments: () => {
    const payments = localStorage.getItem(PAYMENTS_KEY);
    return payments ? JSON.parse(payments) : [];
  },

  getPaymentByBookingId: (bookingId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const payments = paymentService.getAllPayments();
        const payment = payments.find(p => p.bookingId === bookingId);
        resolve(payment || null);
      }, 300);
    });
  },

  validateCard: (cardNumber) => {
    const cleaned = cardNumber.replace(/\s/g, '');
    return cleaned.length === 16 && /^\d+$/.test(cleaned);
  },

  validateCVV: (cvv) => {
    return cvv.length === 3 && /^\d+$/.test(cvv);
  },

  validateExpiry: (expiry) => {
    const [month, year] = expiry.split('/');
    if (!month || !year) return false;

    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;

    const expMonth = parseInt(month);
    const expYear = parseInt(year);

    if (expMonth < 1 || expMonth > 12) return false;
    if (expYear < currentYear) return false;
    if (expYear === currentYear && expMonth < currentMonth) return false;

    return true;
  }
};

export default paymentService;
