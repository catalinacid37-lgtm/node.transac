import express from 'express';
import pkg from 'pg';
const { Pool } = pkg;
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'bcibcibci',
  database: 'practica_clientes'
});

app.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT NOW()');
    res.json({ ok: true, data: rows });
  } catch (e) {
    res.status(500).json({ ok: false, mensaje: e.message });
  }
});

app.listen(3003, () => {
  console.log('Servidor corriendo en http://localhost:3003');
});