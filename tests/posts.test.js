import { postsController } from '../src/controllers/postsController.js';
  import { newPost } from '../src/testData/postData.js';                                                                                                                                           
                  
  describe('Posts API', () => {                                                                                                                                                                    
    test('GET /posts should return list of posts', async () => {
      const response = await postsController.getAllPosts();                                                                                                                                        
                                                                                                                                                                                                   
      expect(response.status).toBe(200);
      expect(Array.isArray(response.data)).toBe(true);                                                                                                                                             
      expect(response.data.length).toBeGreaterThan(0);
      expect(response.data[0]).toHaveProperty('userId');
      expect(response.data[0]).toHaveProperty('id');                                                                                                                                               
      expect(response.data[0]).toHaveProperty('title');
      expect(response.data[0]).toHaveProperty('body');                                                                                                                                             
    });           
                                                                                                                                                                                                   
    test('GET /posts/1 should return one post with correct data', async () => {                                                                                                                    
      const response = await postsController.getPostById(1);
                                                                                                                                                                                                   
      expect(response.status).toBe(200);
      expect(response.data).toHaveProperty('userId', 1);
      expect(response.data).toHaveProperty('id', 1);                                                                                                                                               
      expect(response.data).toHaveProperty('title');
      expect(response.data).toHaveProperty('body');                                                                                                                                                
    });                                                                                                                                                                                            
  
    test('POST /posts should create a new post', async () => {                                                                                                                                     
      const response = await postsController.createPost(newPost);

      expect(response.status).toBe(201);
      expect(response.data).toHaveProperty('title', newPost.title);
      expect(response.data).toHaveProperty('body', newPost.body);                                                                                                                                  
      expect(response.data).toHaveProperty('userId', newPost.userId);
      expect(response.data).toHaveProperty('id');                                                                                                                                                  
    });           
  });    