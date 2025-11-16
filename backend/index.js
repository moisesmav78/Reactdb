const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'ciudadadesdb',
  password: 'postgres',
  port: 5432,
});

// GET - Obtener ciudades
app.get('/ciudades', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM ciudades');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en la base de datos');
  }
});

// POST - Agregar ciudad
app.post('/ciudades', async (req, res) => {
  const { nombre, pais, poblacion } = req.body;
  try {
    await pool.query(
      'INSERT INTO ciudades(nombre, pais, poblacion) VALUES($1,$2,$3)',
      [nombre, pais, poblacion]
    );
    res.send('Ciudad agregada');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en la base de datos');
  }
});

if (require.main === module) {
  app.listen(5000, () =>
    console.log('Servidor corriendo en http://localhost:5000/ciudades')
  );
}

module.exports = app;
