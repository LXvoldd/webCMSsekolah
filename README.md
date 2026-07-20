Ini versi perbaikan dari file `README.md` kamu. Struktur kodenya sudah diperbaiki, tanda blok kode (```) yang rusak sudah dirapikan, tautan URL repository disesuaikan dengan akun GitHub kamu (`LXvoldd/webCMSsekolah`), dan format teksnya dibuat *clean* agar langsung rapi saat dirender di GitHub.

Silakan langsung klik tombol **Copy** di pojok kanan atas blok kode di bawah ini:

```markdown
# 🏫 CMS Website Sekolah

Sistem Manajemen Konten (CMS) untuk Website Sekolah yang dibangun dengan React, Supabase, dan Tailwind CSS. Mendukung manajemen berita, pendaftaran PPDB online, dan panel admin.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-6-purple?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase)

---

## ✨ Fitur

### 📱 **Halaman Publik**
- **Homepage** - Tampilan utama dengan profil sekolah & berita terbaru
- **Berita** - Daftar berita dengan filter kategori (Berita, Pengumuman, Prestasi)
- **Detail Berita** - Halaman baca berita lengkap
- **PPDB Daftar** - Form pendaftaran siswa baru + upload dokumen
- **PPDB Cek Status** - Cek status kelulusan dengan nomor pendaftaran

### 🔐 **Panel Admin**
- **Dashboard** - Statistik ringkasan (total berita, pendaftar, verifikasi)
- **Kelola Berita** - CRUD berita (draft/publish)
- **Kelola PPDB** - Verifikasi/tolak pendaftar, lihat dokumen

---

## 🛠️ Teknologi

| Teknologi | Keterangan |
|-----------|------------|
| **React 19** | Library UI |
| **Vite** | Build tool & dev server |
| **React Router DOM** | Routing SPA |
| **Tailwind CSS 4** | Styling utility-first |
| **Lucide React** | Icon library |
| **Supabase** | Backend (Auth, Database, Storage) |

---

## 📁 Struktur Folder
```text
src/
├── pages/
│   ├── Home.jsx
│   ├── Berita.jsx
│   ├── BeritaDetail.jsx
│   ├── PPDBDaftar.jsx
│   ├── PPDBCekStatus.jsx
│   ├── AdminLogin.jsx
│   ├── AdminDashboard.jsx
│   ├── AdminPPDB.jsx
│   └── AdminBerita.jsx
├── components/
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Badge.jsx
│   │   ├── Modal.jsx
│   │   └── Input.jsx
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── AdminSidebar.jsx
│   ├── public/
│   │   ├── HeroSection.jsx
│   │   ├── NewsCard.jsx
│   │   └── PPDBBanner.jsx
│   └── admin/
│       ├── PPDBTable.jsx
│       ├── ArticleEditor.jsx
│       └── StatsCard.jsx
├── services/
│   ├── articleService.js
│   ├── ppdbService.js
│   ├── authService.js
│   └── profileService.js
├── hooks/
│   ├── useAuth.js
│   └── usePPDB.js
└── lib/
    ├── supabaseClient.js
    └── utils.js

```

---

## 🚀 Cara Install

### 1. Clone Repository

```bash
git clone https://github.com/LXvoldd/webCMSsekolah.git
cd webCMSsekolah

```

### 2. Install Dependencies

```bash
npm install

```

### 3. Setup Environment Variables

Buat file `.env` di root project:

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

```

*Dapatkan URL & Anon Key dari Supabase Dashboard → Settings → API*

### 4. Setup Database Supabase

Jalankan SQL berikut di SQL Editor Supabase:

```sql
-- Tabel school_profiles
CREATE TABLE school_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  tagline TEXT,
  address TEXT,
  phone TEXT,
  email TEXT,
  logo_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabel articles
CREATE TABLE articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  category TEXT CHECK (category IN ('BERITA', 'PENGUMUMAN', 'PRESTASI')),
  cover_image_url TEXT,
  status TEXT DEFAULT 'DRAFT' CHECK (status IN ('DRAFT', 'PUBLISHED')),
  published_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabel ppdb_applicants
CREATE TABLE ppdb_applicants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  registration_number TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  nisn TEXT,
  email TEXT,
  gender TEXT CHECK (gender IN ('L', 'P')),
  phone TEXT,
  track TEXT CHECK (track IN ('PRESTASI', 'ZONASI', 'AFIRMASI')),
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'VERIFIED', 'REJECTED')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Tabel ppdb_documents
CREATE TABLE ppdb_documents (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  applicant_id UUID REFERENCES ppdb_applicants(id) ON DELETE CASCADE,
  document_type TEXT CHECK (document_type IN ('KK', 'IJAZAH', 'AKTA')),
  file_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

```

### 5. Setup RLS Policies

```sql
-- Enable RLS
ALTER TABLE school_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE ppdb_applicants ENABLE ROW LEVEL SECURITY;
ALTER TABLE ppdb_documents ENABLE ROW LEVEL SECURITY;

-- Public policies
CREATE POLICY "Public read profiles" ON school_profiles FOR SELECT USING (true);
CREATE POLICY "Public read published articles" ON articles FOR SELECT USING (status = 'PUBLISHED');
CREATE POLICY "Anyone register PPDB" ON ppdb_applicants FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone read own PPDB" ON ppdb_applicants FOR SELECT USING (true);

-- Admin policies
CREATE POLICY "Admin manage articles" ON articles FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin update PPDB" ON ppdb_applicants FOR UPDATE USING (auth.role() = 'authenticated');

```

### 6. Setup Storage Bucket

1. Buka Supabase Dashboard → Storage
2. Buat bucket baru dengan nama: `ppdb-documents`
3. Centang opsi **Public bucket**

### 7. Buat Admin User

Buka Supabase Dashboard → Authentication → Users → Add User:

```text
Email: admin@sekolah.sch.id
Password: Admin123!

```

*Pastikan centang ✅ **Auto Confirm User***

### 8. Insert Data Dummy

```sql
INSERT INTO school_profiles (name, tagline, address, phone, email)
VALUES ('SekolahKu', 'Membangun Generasi Unggul', 'Jl. Pendidikan No. 123, Jakarta', '+62 123 4567 890', 'info@sekolahku.sch.id');

INSERT INTO articles (title, slug, content, category, status, published_at)
VALUES 
  ('Selamat Datang Tahun Ajaran Baru', 'tahun-ajaran-baru', '<p>Selamat datang siswa baru!</p>', 'BERITA', 'PUBLISHED', NOW()),
  ('Juara Olimpiade Nasional', 'juara-olimpiade', '<p>Siswa berprestasi!</p>', 'PRESTASI', 'PUBLISHED', NOW());

```

### 9. Jalankan Development Server

```bash
npm run dev

```

Akses di browser melalui: `http://localhost:5173`

---

## 🔑 Akses Halaman

### **Public Pages**

| Halaman | URL |
| --- | --- |
| Home | `/` |
| Berita | `/berita` |
| Detail Berita | `/berita/:slug` |
| PPDB Daftar | `/ppdb-daftar` |
| Cek Status | `/ppdb-cek-status` |

### **Admin Pages**

| Halaman | URL |
| --- | --- |
| Login | `/admin/login` |
| Dashboard | `/admin/dashboard` |
| Kelola PPDB | `/admin/ppdb` |
| Kelola Berita | `/admin/berita` |

### **Default Admin Account**

```text
Email: admin@sekolah.sch.id
Password: Admin123!

```

---

## 📦 Build Production

```bash
npm run build

```

Output aplikasi akan berada di folder `dist/`, siap untuk di-deploy ke Vercel, Netlify, atau platform hosting static lainnya.

---

## 🤝 Kontribusi

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b fitur-baru`)
3. Commit perubahan kamu (`git commit -m 'Menambah fitur baru'`)
4. Push ke branch tersebut (`git push origin fitur-baru`)
5. Buat Pull Request baru

---

## 📄 Lisensi

MIT License - Lihat file `LICENSE` untuk detail lebih lanjut.

---

## 📧 Kontak

Untuk pertanyaan atau bantuan, silakan hubungi:

* **Email:** developer@sekolah.sch.id
* **Website:** [https://sekolahku.sch.id](https://sekolahku.sch.id)

```

```
