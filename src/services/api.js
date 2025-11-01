// API Service Layer for Website Communication
class ApiService {
  constructor() {
    this.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
    this.token = localStorage.getItem('userToken');
  }

  // Set authorization token
  setToken(token) {
    this.token = token;
    localStorage.setItem('userToken', token);
  }

  // Get authorization headers
  getHeaders() {
    return {
      'Content-Type': 'application/json',
      ...(this.token && { 'Authorization': `Bearer ${this.token}` })
    };
  }

  // Generic API request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getHeaders(),
      ...options
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Cars Management (Public)
  async getCars(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/cars${queryParams ? `?${queryParams}` : ''}`);
  }

  async getCarById(id) {
    return this.request(`/cars/${id}`);
  }

  // Reviews Management (Public)
  async getReviews(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return this.request(`/reviews${queryParams ? `?${queryParams}` : ''}`);
  }

  async submitReview(review) {
    return this.request('/reviews', {
      method: 'POST',
      body: JSON.stringify(review)
    });
  }

  // User Authentication
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
  }

  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  }

  async logout() {
    const result = await this.request('/auth/logout', {
      method: 'POST'
    });
    this.token = null;
    localStorage.removeItem('userToken');
    return result;
  }

  // User Profile
  async getUserProfile() {
    return this.request('/user/profile');
  }

  async updateUserProfile(userData) {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(userData)
    });
  }

  // Orders
  async createOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData)
    });
  }

  async getUserOrders() {
    return this.request('/user/orders');
  }

  // Contact/Consultation Forms
  async submitConsultationRequest(data) {
    return this.request('/consultation', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async submitCallbackRequest(data) {
    return this.request('/callback', {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }
}

// Create singleton instance
const apiService = new ApiService();

export default apiService;
