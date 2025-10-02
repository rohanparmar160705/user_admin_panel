import api from './api';

export const authService = {
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  },

  signup: async (userData) => {
    try {
      const response = await api.post('/auth/signup', userData);
      return response.data;
    } catch (error) {
      const errorMessage = error.response?.data?.errors?.[0]?.msg || 
                          error.response?.data?.message || 
                          'Signup failed';
      throw new Error(errorMessage);
    }
  },

  verifyToken: async (token) => {
    try {
      // For now, we'll just check if we can get users (which requires auth)
      await api.get('/users', {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Return a mock user object since we don't have a profile endpoint
      return { id: 1, firstName: 'Admin', lastName: 'User', email: 'admin@example.com' };
    } catch (error) {
      console.error(error);
      throw new Error('Token verification failed');
    }
  },
};
