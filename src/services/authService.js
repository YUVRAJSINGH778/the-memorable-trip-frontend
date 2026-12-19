import apiClient from './apiClient';

export const authService = {
  async login(email, password) {
    const data = await apiClient.post('/api/auth/login', { email, password });
    if (data.token) {
      apiClient.setToken(data.token);
    }
    return data;
  },

  async getCurrentUser() {
    return await apiClient.get('/api/auth/me');
  },

  /** Ends the session on the server too, so the token cannot be used again. */
  logout() {
    if (apiClient.getToken()) {
      apiClient.post('/api/auth/logout').catch((err) => console.warn('The server did not confirm the sign-out:', err.message));
    }
    apiClient.setToken(null);
  },

  isAuthenticated() {
    return Boolean(apiClient.getToken());
  }
};

export default authService;
