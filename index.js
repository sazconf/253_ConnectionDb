import 'dotenv/config';
import express from 'express';
import pg from 'pg';

const app = express();
const port = process.env.PORT || 3000;
const { Pool } = pg;

app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  })
);

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'mahasiswa',
  password: process.env.DB_PASSWORD || '',
  port: Number(process.env.DB_PORT) || 5432,
});

app.get('/', (req, res, next) => {
  console.log('TEST DATA :');
  pool
    .query('SELECT * FROM biodata')
    .then((testData) => {
      console.log(testData);
      res.json(testData.rows);
    })
    .catch((err) => {
      console.error(err);
      res.status(500).send('Internal Server Error');
    });
});

app.listen(port, () => {
  console.log(`App running on port ${port}.`);
});
