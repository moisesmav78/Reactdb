const request = require('supertest');
const app = require('../index.js');

describe('API Ciudades', () => {

  it('GET /ciudades debe devolver un array', async () => {
    const res = await request(app).get('/ciudades');
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.status).toBe(200);
  });

  it('POST /ciudades agrega una ciudad', async () => {
    const res = await request(app)
      .post('/ciudades')
      .send({ nombre: 'Tokio', pais: 'Japón', poblacion: 14000000 });

    expect(res.text).toBe('Ciudad agregada');
    expect(res.status).toBe(200);
  });

});
