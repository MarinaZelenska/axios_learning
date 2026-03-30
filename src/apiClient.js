import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000,
});

apiClient.interceptors.request.use(
  (config) => {
    if (config.data) {
      console.log('[REQUEST DATA]:', config.data);
    }
    return config;
  },
  (error) => {
    console.error('[REQUEST ERROR]:', error.message);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      console.error(`[RESPONSE ERROR] Status: ${error.response.status}`);
      console.error('[RESPONSE ERROR DATA]:', error.response.data);
    } else {
      console.error('[RESPONSE ERROR]:', error.message);
    }
    return Promise.reject(error);
  }
);

export default apiClient;