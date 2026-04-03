import apiClient from '../clients/apiClient.js';
                                                                                                                                                                                                   
export const postsController = {
  getAllPosts: () => apiClient.get('/posts'),
  getPostById: (id) => apiClient.get(`/posts/${id}`),
  createPost: (data) => apiClient.post('/posts', data),                                                                                                                                          
};
