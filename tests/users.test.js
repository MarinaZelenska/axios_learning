import { usersController } from '../src/controllers/usersController.js';
                                                                                                                                                                                                   
  describe('Users API', () => {
    test('GET /users/1 should return one user with correct structure', async () => {
      const response = await usersController.getUserById(1);                                                                                                                                       
  
      expect(response.status).toBe(200);                                                                                                                                                           
      expect(response.data).toHaveProperty('id', 1);
      expect(response.data).toHaveProperty('name');                                                                                                                                                
      expect(response.data).toHaveProperty('username');
      expect(response.data).toHaveProperty('email');                                                                                                                                               
      expect(response.data).toHaveProperty('address');                                                                                                                                             
      expect(response.data).toHaveProperty('company');
    });                                                                                                                                                                                            
  });             
