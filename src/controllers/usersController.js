import apiClient from '../clients/apiClient.js';
                                                                                                                                                                                                   
  export const usersController = {
    getUserById: (id) => apiClient.get(`/users/${id}`),
  };                                                                                                                                                                                               
  