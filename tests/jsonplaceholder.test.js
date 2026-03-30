import apiClient from '../src/apiClient.js';

describe('JSONPlaceholder API tests with Axios + Jest', () => {
  test('GET /posts should return list of posts', async () => {
    const response = await apiClient.get('/posts');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
    expect(response.data.length).toBeGreaterThan(0);

    expect(response.data[0]).toHaveProperty('userId');
    expect(response.data[0]).toHaveProperty('id');
    expect(response.data[0]).toHaveProperty('title');
    expect(response.data[0]).toHaveProperty('body');
  });

  test('GET /posts/1 should return one post with correct data', async () => {
    const response = await apiClient.get('/posts/1');

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('userId', 1);
    expect(response.data).toHaveProperty('id', 1);
    expect(response.data).toHaveProperty('title');
    expect(response.data).toHaveProperty('body');
  });

  test('GET /users/1 should return one user with correct structure', async () => {
    const response = await apiClient.get('/users/1');

    expect(response.status).toBe(200);
    expect(response.data).toHaveProperty('id', 1);
    expect(response.data).toHaveProperty('name');
    expect(response.data).toHaveProperty('username');
    expect(response.data).toHaveProperty('email');
    expect(response.data).toHaveProperty('address');
    expect(response.data).toHaveProperty('company');
  });

  test('GET /comments?postId=1 should return comments only for postId=1', async () => {
    const response = await apiClient.get('/comments', {
      params: {
        postId: 1,
      },
    });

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

  test('POST /posts should create a new post', async () => {
    const newPost = {
      title: 'My test post',
      body: 'This is a test post body',
      userId: 1,
    };

    const response = await apiClient.post('/posts', newPost);

    expect(response.status).toBe(201);
    expect(response.data).toHaveProperty('title', newPost.title);
    expect(response.data).toHaveProperty('body', newPost.body);
    expect(response.data).toHaveProperty('userId', newPost.userId);
    expect(response.data).toHaveProperty('id');
  });
});

