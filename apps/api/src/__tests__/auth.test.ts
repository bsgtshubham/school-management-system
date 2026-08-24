import request from 'supertest';
import app from '../app';

describe('Auth & API Health Integration Tests', () => {
  it('GET /health should return 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('POST /api/auth/login with invalid credentials should return 401', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'nonexistent@school.com',
      password: 'wrongpassword',
    });
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
    expect(res.body.errorCode).toBe('INVALID_CREDENTIALS');
  });
});
