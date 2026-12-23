# 253_ConnectionDb

## Screenshot

Hasil `GET http://localhost:3000/`:

![Hasil GET Biodata]
<img width="951" height="1018" alt="image" src="https://github.com/user-attachments/assets/db0935c9-6837-49f5-bc83-4f57ac7801ef" />


Express.js application that connects to a PostgreSQL database using `pg` and provides a `GET /` endpoint to retrieve rows from the `biodata` table in the `mahasiswa` database.

## Database Setup

```sql
CREATE DATABASE mahasiswa;

\c mahasiswa;

CREATE TABLE biodata (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  nim VARCHAR(20) NOT NULL UNIQUE,
  kelas VARCHAR(10) NOT NULL
);

INSERT INTO biodata (nama, nim, kelas)
VALUES ('Sazzad', '20240140253', 'B');
```

## How to Run

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and set your PostgreSQL password:

   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=mahasiswa
   DB_PASSWORD=your_postgres_password
   DB_PORT=5432
   PORT=3000
   ```

3. Start the server:

   ```bash
   node index.js
   ```

   or:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000/` in your browser or Postman.
