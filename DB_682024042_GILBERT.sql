-- 1. Tabel Users (untuk autentikasi)
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('admin', 'user'))
);

-- 2. Tabel Skills (keahlian)
CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama_skill TEXT NOT NULL,
    level_skill INTEGER NOT NULL CHECK(level_skill >= 0 AND level_skill <= 100)
);

-- 3. Tabel Projects (proyek portfolio)
CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama_pryek TEXT NOT NULL,
    deskripsi TEXT,
    gambar TEXT,
    github_link TEXT,
    demo_link TEXT
);

-- 4. Tabel Profile (profil pribadi)
CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    telepon TEXT,
    alamat TEXT,
    deskripsi TEXT,
    foto TEXT,
    nama_panggilan TEXT,
    tempat_lahir TEXT,
    tanggal_lahir DATE,
    universitas TEXT,
    fakultas TEXT,
    program_studi TEXT,
    semester INTEGER CHECK(semester >= 1 AND semester <= 14)
);

-- 5. Tabel Experiences (pesan kontak)
CREATE TABLE IF NOT EXISTS experiences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    email TEXT NOT NULL,
    pesan TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
