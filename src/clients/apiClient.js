import axios from 'axios';
  import { API_CONFIG } from '../config/apiConfig.js';                                                                                                                                             
                  
  const apiClient = axios.create(API_CONFIG);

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