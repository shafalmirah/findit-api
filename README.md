# FindIt — School Lost and Found API

FindIt adalah REST API untuk membantu warga sekolah melaporkan barang hilang dan barang temuan. Siswa dapat membuat laporan dan mengajukan klaim kepemilikan barang, sedangkan admin bertugas mengelola kategori, menerima barang temuan, serta memeriksa klaim.

## Fitur Utama

- Registrasi dan login pengguna.
- Autentikasi menggunakan JWT.
- Hak akses berdasarkan role STUDENT dan ADMIN.
- CRUD kategori barang.
- CRUD laporan barang hilang dan ditemukan.
- Upload foto barang.
- Validasi data menggunakan DTO.
- Serah terima barang temuan kepada admin.
- Pengajuan klaim kepemilikan barang.
- Persetujuan dan penolakan klaim oleh admin.
- Dokumentasi API menggunakan Swagger.

## Teknologi

- **Backend:** NestJS
- **Bahasa:** TypeScript
- **Database:** PostgreSQL
- **Database Hosting:** Supabase
- **ORM:** TypeORM
- **Authentication:** JWT
- **Validation:** class-validator
- **API Documentation:** Swagger

## Struktur Database

FindIt memiliki empat tabel utama:

1. `users` — menyimpan data pengguna dan admin.
2. `categories` — menyimpan kategori barang.
3. `items` — menyimpan laporan barang.
4. `claims` — menyimpan pengajuan klaim barang.

Dokumentasi ERD tersedia di:

`docs/ERD-FindIt.pdf`

## Instalasi

Pastikan Node.js sudah terpasang.

Clone repository:

```bash
git clone URL_REPOSITORY_GITHUB
```

Masuk ke folder project:

```bash
cd find-it-api
```

Install dependencies:

```bash
npm install
```

## Konfigurasi Environment

Buat file `.env` di folder utama project.

Isi dengan konfigurasi berikut:

```env
DB_HOST=host_supabase
DB_PORT=5432
DB_USERNAME=username_database
DB_PASSWORD=password_database
DB_DATABASE=nama_database
DB_SCHEMA=findit

JWT_SECRET=isi_dengan_secret_sendiri
```

Sesuaikan nilainya dengan konfigurasi Supabase milik sendiri. Jangan membagikan file `.env` karena berisi informasi rahasia.

## Menjalankan Project

Jalankan aplikasi dalam mode development:

```bash
npm run start:dev
```

Jika berhasil, API berjalan di:

`http://localhost:3000`

## Dokumentasi API

Swagger dapat diakses melalui:

`http://localhost:3000/api`

Swagger digunakan untuk melihat endpoint, mengirim request, dan menguji response API.

## Daftar Endpoint

### Authentication

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/auth/register` | Registrasi pengguna |
| POST | `/auth/login` | Login pengguna |

### Categories

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/categories` | Membuat kategori |
| GET | `/categories` | Melihat semua kategori |
| GET | `/categories/:id` | Melihat detail kategori |
| PATCH | `/categories/:id` | Mengubah kategori |
| DELETE | `/categories/:id` | Menghapus kategori |

### Items

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/items` | Membuat laporan barang |
| GET | `/items` | Melihat semua laporan |
| GET | `/items/:id` | Melihat detail laporan |
| PATCH | `/items/:id` | Mengubah laporan |
| DELETE | `/items/:id` | Menghapus laporan |
| PATCH | `/items/:id/confirm-handover` | Mengonfirmasi serah terima barang |

### Claims

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/claims/:itemId` | Mengajukan klaim |
| GET | `/claims` | Melihat semua klaim |
| PATCH | `/claims/:id` | Memeriksa dan memperbarui status klaim |

## Hak Akses Pengguna

**STUDENT**
- Melihat kategori.
- Membuat laporan barang.
- Mengelola laporan miliknya.
- Mengajukan klaim barang.

**ADMIN**
- Mengelola kategori.
- Melihat dan mengelola laporan barang.
- Mengonfirmasi serah terima barang.
- Melihat seluruh pengajuan klaim.
- Menyetujui atau menolak klaim.

## Upload Foto

Foto barang diunggah melalui endpoint `POST /items` menggunakan multipart/form-data dengan field `photo`.

File foto disimpan di folder:

`uploads/items`

## Menjalankan Pengujian

```bash
npm run test
```

## Author

Project Akhir Backend Development — FindIt.

Dibuat sebagai proyek pembelajaran Backend Development menggunakan NestJS dan TypeORM.