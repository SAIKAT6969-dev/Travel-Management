const USERS_KEY = 'tripmate_users';
const CURRENT_USER_KEY = 'tripmate_current_user';

const authService = {
  signup: (userData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = authService.getAllUsers();

        const existingUser = users.find(u => u.email === userData.email);
        if (existingUser) {
          reject({ message: 'User already exists with this email' });
          return;
        }

        const newUser = {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          password: userData.password,
          role: userData.role || 'user',
          createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));

        const userWithoutPassword = { ...newUser };
        delete userWithoutPassword.password;

        resolve(userWithoutPassword);
      }, 500);
    });
  },

  login: (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = authService.getAllUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
          const userWithoutPassword = { ...user };
          delete userWithoutPassword.password;

          localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
          resolve(userWithoutPassword);
        } else {
          reject({ message: 'Invalid email or password' });
        }
      }, 500);
    });
  },

  logout: () => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  getCurrentUser: () => {
    const user = localStorage.getItem(CURRENT_USER_KEY);
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return authService.getCurrentUser() !== null;
  },

  isAdmin: () => {
    const user = authService.getCurrentUser();
    return user && user.role === 'admin';
  },

  getAllUsers: () => {
    const users = localStorage.getItem(USERS_KEY);
    if (!users) {
      const defaultUsers = [
        {
          id: '1',
          name: 'Admin User',
          email: 'admin@tripmate.com',
          password: 'admin123',
          role: 'admin',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'John Doe',
          email: 'user@tripmate.com',
          password: 'user123',
          role: 'user',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
      return defaultUsers;
    }
    return JSON.parse(users);
  },

  initializeDefaultUsers: () => {
    const users = localStorage.getItem(USERS_KEY);
    if (!users) {
      authService.getAllUsers();
    }
  }
};

authService.initializeDefaultUsers();

export default authService;
