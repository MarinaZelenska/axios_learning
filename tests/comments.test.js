import { commentsController } from '../src/controllers/commentsController.js';

  describe('Comments API', () => {
    test('GET /comments?postId=1 should return comments only for postId=1', async () => {
      const response = await commentsController.getCommentsByPostId(1);                                                                                                                            
                                                                                                                                                                                                   
      expect(response.status).toBe(200);                                                                                                                                                           
      expect(Array.isArray(response.data)).toBe(true);                                                                                                                                             
      expect(response.data.length).toBeGreaterThan(0);
                                                                                                                                                                                                   
      response.data.forEach((comment) => {
        expect(comment.postId).toBe(1);                                                                                                                                                            
        expect(comment).toHaveProperty('id');
        expect(comment).toHaveProperty('name');                                                                                                                                                    
        expect(comment).toHaveProperty('email');
        expect(comment).toHaveProperty('body');                                                                                                                                                    
      });                                                                                                                                                                                          
    });
  });              