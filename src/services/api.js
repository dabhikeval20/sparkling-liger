import axios from 'axios';

// Create a custom mock Axios instance
const api = axios.create({
  baseURL: 'https://api.sainathautoadvisor-dummy.com/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercept requests and mock them rather than sending to a real server
api.interceptors.request.use((config) => {
  // Return a promise that resolves with simulated data after a 1.2-second delay
  return new Promise((resolve) => {
    setTimeout(() => {
      let data = {};
      if (config.url === '/contact' && config.method === 'post') {
        data = {
          success: true,
          message: 'Thank you! Your message has been received. Our expert will contact you shortly.',
          data: config.data
        };
      } else if (config.url === '/services' && config.method === 'get') {
        data = {
          success: true,
          services: [
            { id: 1, title: 'All Types of Insurance', count: 350 },
            { id: 2, title: 'RTO Vehicle Licence', count: 540 },
            { id: 3, title: 'Vehicle Name Transfer', count: 210 }
          ]
        };
      } else {
        data = { success: true, message: 'Mock response success' };
      }
      
      resolve({
        data,
        status: 200,
        statusText: 'OK',
        headers: {},
        config,
      });
    }, 1200); // 1.2s delay to show skeleton states/loading indicators
  });
}, (error) => {
  return Promise.reject(error);
});

export const submitContactForm = async (formData) => {
  try {
    const response = await api.post('/contact', formData);
    return response.data;
  } catch (error) {
    console.error('API submitContactForm error:', error);
    throw error;
  }
};

export default api;
