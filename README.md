# Todo Frontend (React + Vite)

Frontend Todo yang terintegrasi dengan API NestJS dari Tugas Modul 9. Tampilannya bergaya papan keberangkatan (split-flap board): setiap tugas adalah satu baris "flap", dicentang untuk menandai selesai.

## Fitur

- **List Todo** — mengambil semua todo dari `GET /api/v1/todos` saat halaman dimuat.
- **Add Todo** — form menambah todo baru via `POST /api/v1/todos`.
- **Toggle Complete** — checkbox pada setiap baris memanggil `PUT /api/v1/todos/:id` untuk mengubah status `completed`.
- **Delete Todo** — tombol ✕ memanggil `DELETE /api/v1/todos/:id`.
- **Filter** — tab Semua / Aktif / Selesai (filter dilakukan di sisi frontend dari data yang sudah dimuat).
- **Loading & Error handling terpisah per operasi**:
  - Loading awal saat mengambil daftar todo, dengan tombol "Coba Lagi" jika gagal.
  - Loading pada tombol "Tambah" saat POST berlangsung.
  - Baris todo yang sedang di-toggle/dihapus otomatis nonaktif (opacity turun) dan tombolnya disabled agar tidak diklik dua kali.
  - Pesan error ditampilkan sebagai banner merah dengan opsi tutup/ulangi.

## Struktur Proyek

```
todo-frontend/
├── src/
│   ├── api/
│   │   ├── axiosInstance.js   # instance axios + interceptor logging
│   │   └── todoApi.js         # fungsi getTodos, createTodo, updateTodo, deleteTodo
│   ├── components/
│   │   ├── AddTodo.jsx
│   │   ├── FilterBar.jsx
│   │   ├── TodoItem.jsx
│   │   ├── TodoList.jsx
│   │   └── StatusMessage.jsx
│   ├── App.jsx                # state management (useState/useEffect) + handler CRUD
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env                       # VITE_API_URL
├── index.html
├── package.json
└── vite.config.js
```

## Menjalankan Proyek

1. Install dependency:
   ```bash
   npm install
   ```

2. Atur URL API backend di `.env` (default sudah diisi):
   ```
   VITE_API_URL=http://localhost:3000/api/v1
   ```
   Sesuaikan port/prefix dengan konfigurasi NestJS kamu di Tugas Modul 9.

3. Jalankan backend NestJS terlebih dahulu (`npm run start:dev` di proyek Modul 9), lalu jalankan frontend:
   ```bash
   npm run dev
   ```
   Aplikasi berjalan di `http://localhost:5173`.

## Catatan Integrasi dengan Backend NestJS

- **CORS**: pastikan di `main.ts` NestJS ada `app.enableCors({ origin: 'http://localhost:5173' })` (atau `origin: true` saat development), agar browser tidak memblokir request dari frontend.
- **Prefix API**: kode ini mengasumsikan backend memakai global prefix `api/v1` (`app.setGlobalPrefix('api/v1')`). Jika prefix berbeda, cukup ubah `VITE_API_URL` di `.env`, tidak perlu mengubah kode.
- **Bentuk data todo**: kode mengasumsikan setiap todo memiliki minimal `{ id, title, completed }`. Jika field di backend kamu berbeda (misal `name` bukan `title`), sesuaikan di `src/api/todoApi.js` dan `src/components/TodoItem.jsx`.
- **Logging**: setiap request dan response (termasuk error) dicetak ke console browser oleh interceptor di `src/api/axiosInstance.js`, berguna untuk debugging saat integrasi.

## Build untuk Produksi

```bash
npm run build
npm run preview
```
