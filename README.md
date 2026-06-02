# Health Independence

Health Independence adalah aplikasi web fullstack untuk pemantauan kesehatan mandiri. Pengguna dapat login, mencatat data kesehatan harian, melihat ringkasan terbaru, memantau grafik perkembangan, dan meninjau riwayat kesehatan lengkap.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Recharts
- Backend: Node.js, Express.js
- Database: PostgreSQL dengan `pg`
- Tools: `dotenv`, `cors`, `nodemon`

## Struktur Project

```text
health-independence/
├── backend/
│   ├── migrations/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
└── README.md
```

## Fitur

- Login sederhana menggunakan tabel `users` dan session berbasis `localStorage`
- Input data kesehatan: tekanan darah, berat badan, detak jantung, konsumsi air, aktivitas harian
- Dashboard dengan summary cards indikator terbaru
- Grafik monitoring harian dan mingguan menggunakan Recharts
- Riwayat kesehatan lengkap dalam tabel responsif
- Dummy data: 1 user dan 20 catatan kesehatan

## Konfigurasi Environment

Salin file environment:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Isi default backend:

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=health_independence
```

Backend dan migration sama-sama memakai `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, dan `DB_NAME` dari file `.env`.

Isi default frontend:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Setup Database

Buat database PostgreSQL:

```sql
CREATE DATABASE health_independence;
```

Jalankan migration lengkap beserta dummy data:

```bash
cd backend
npm install
npm run migrate up
```

Folder `backend/migrations` akan:

- Membuat tabel `users`
- Membuat tabel `health_records`
- Menambahkan 1 user dummy
- Menambahkan 20 data dummy untuk grafik dan tabel

Jika perlu rollback satu migration:

```bash
npm run migrate down
```

Jika perlu membuat migration baru:

```bash
npm run migrate create nama_migration
```

Backend memakai ESM penuh dan `backend/migrate.js` untuk meneruskan command `up`, `down`, `redo`, dan `create` ke `node-pg-migrate` sambil tetap membaca `DB_*` dari `.env`.

## Menjalankan Backend

```bash
cd backend
npm install
npm run dev
```

Backend tersedia di `http://localhost:5000`.

### Endpoint API

#### `POST /api/auth/login`

Request:

```json
{
  "email": "user@mail.com",
  "password": "password"
}
```

Response:

```json
{
  "success": true,
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "user@mail.com"
  }
}
```

#### `POST /api/health-records`

Request:

```json
{
  "user_id": 1,
  "blood_pressure": "120/80",
  "weight": 65,
  "heart_rate": 75,
  "water_intake": 2.5,
  "daily_activity": "Jogging 30 menit"
}
```

#### `GET /api/health-records?userId=1`

Mengambil seluruh riwayat kesehatan milik pengguna.

#### `GET /api/dashboard?userId=1&period=daily`

Mengambil ringkasan terbaru dan dataset grafik. Gunakan `period=weekly` untuk agregasi mingguan.

## Menjalankan Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend tersedia di `http://localhost:5173`.

## Kredensial Dummy

- Email: `user@mail.com`
- Password: `password`

## Catatan Implementasi

- Backend memakai service layer agar query database terpisah dari controller
- Frontend memakai context auth sederhana untuk sinkronisasi `localStorage`
- UI memakai Tailwind dengan layout card modern, ringan, dan responsif
- Grafik menggunakan tiga metrik utama: berat badan, detak jantung, dan konsumsi air
