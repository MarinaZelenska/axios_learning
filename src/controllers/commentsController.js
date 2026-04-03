import apiClient from '../clients/apiClient.js';
                                                                                                                                                                                                   
export const commentsController = {
  getCommentsByPostId: (postId) =>                                                                                                                                                               
    apiClient.get('/comments', { params: { postId } }),
};