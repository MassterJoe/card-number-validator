import request from 'supertest';
import app from '../../app';

describe('CardValidatorController Integration Test', () => {
  it('should return 200 and isValid true for a valid card number', async () => {
    const res = await request(app)
      .post('/api/v1/card/validate')
      .send({ cardNumber: '79927398713' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(res.body.data.isValid).toBe(true);
  });

  it('should return 200 and isValid false for an invalid card number', async () => {
    const res = await request(app)
      .post('/api/v1/card/validate')
      .send({ cardNumber: '79927398714' });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(res.body.data.isValid).toBe(false);
  });

  it('should return 400 for a missing card number', async () => {
    const res = await request(app)
      .post('/api/v1/card/validate')
      .send({});

    expect(res.status).toBe(400);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toContain('Card number is required and must be a non-empty string');
  });

  it('should return 400 when cardNumber is not a string', async () => {
    const res = await request(app)
      .post('/api/v1/card/validate')
      .send({ cardNumber: 1234567890 });

    expect(res.status).toBe(400);
    expect(res.body.status).toBe('error');
    expect(res.body.message).toContain('Card number is required and must be a non-empty string');
  });
});
