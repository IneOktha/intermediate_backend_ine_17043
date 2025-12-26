-- SQL Script untuk membuat database dan semua tabel EduCourse App
-- Jalankan script ini di MySQL untuk membuat struktur database

-- Buat database (jika belum ada)
CREATE DATABASE IF NOT EXISTS educourse_db;
USE educourse_db;

-- 1. Tabel User
CREATE TABLE IF NOT EXISTS user (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('murid', 'tutor', 'admin') DEFAULT 'murid',
  foto_profil VARCHAR(255),
  no_hp VARCHAR(20),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Tabel Tutor
CREATE TABLE IF NOT EXISTS tutor (
  tutor_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNIQUE NOT NULL,
  bio TEXT,
  keahlian VARCHAR(255),
  pengalaman TEXT,
  rating DECIMAL(3,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE
);

-- 3. Tabel Kategori_Kelas
CREATE TABLE IF NOT EXISTS kategori_kelas (
  kategori_id INT AUTO_INCREMENT PRIMARY KEY,
  nama_kategori VARCHAR(100) NOT NULL,
  deskripsi TEXT,
  status ENUM('active', 'inactive') DEFAULT 'active'
);

-- 4. Tabel Kelas
CREATE TABLE IF NOT EXISTS kelas (
  kelas_id INT AUTO_INCREMENT PRIMARY KEY,
  tutor_id INT NOT NULL,
  kategori_id INT NOT NULL,
  judul_kelas VARCHAR(200) NOT NULL,
  deskripsi TEXT,
  harga DECIMAL(10,2) NOT NULL,
  level ENUM('Beginner', 'Intermediate', 'Advanced') DEFAULT 'Beginner',
  thumbnail VARCHAR(255),
  status ENUM('active', 'inactive', 'draft') DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tutor_id) REFERENCES tutor(tutor_id) ON DELETE CASCADE,
  FOREIGN KEY (kategori_id) REFERENCES kategori_kelas(kategori_id) ON DELETE RESTRICT
);

-- 5. Tabel Kelas_Saya (Enrollment)
CREATE TABLE IF NOT EXISTS kelas_saya (
  kls_saya_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  kelas_id INT NOT NULL,
  progress INT DEFAULT 0,
  status ENUM('enrolled', 'completed', 'dropped') DEFAULT 'enrolled',
  tanggal_mulai DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE,
  FOREIGN KEY (kelas_id) REFERENCES kelas(kelas_id) ON DELETE CASCADE,
  UNIQUE KEY unique_enrollment (user_id, kelas_id)
);

-- 6. Tabel Order
CREATE TABLE IF NOT EXISTS `order` (
  order_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_harga DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending',
  tanggal_order TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE
);

-- 7. Tabel Pembayaran
CREATE TABLE IF NOT EXISTS pembayaran (
  pembayaran_id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT UNIQUE NOT NULL,
  metode ENUM('transfer', 'ewallet', 'credit_card') NOT NULL,
  jumlah DECIMAL(10,2) NOT NULL,
  status ENUM('pending', 'success', 'failed') DEFAULT 'pending',
  bukti VARCHAR(255),
  tgl_bayar TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (order_id) REFERENCES `order`(order_id) ON DELETE CASCADE
);

-- 8. Tabel Pretest
CREATE TABLE IF NOT EXISTS pretest (
  pretest_id INT AUTO_INCREMENT PRIMARY KEY,
  kelas_id INT NOT NULL,
  pertanyaan TEXT NOT NULL,
  tipe_soal ENUM('multiple_choice', 'essay', 'true_false') DEFAULT 'multiple_choice',
  jawaban TEXT,
  skor INT DEFAULT 0,
  FOREIGN KEY (kelas_id) REFERENCES kelas(kelas_id) ON DELETE CASCADE
);

-- 9. Tabel Review
CREATE TABLE IF NOT EXISTS review (
  review_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  kelas_id INT NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5),
  komentar TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES user(user_id) ON DELETE CASCADE,
  FOREIGN KEY (kelas_id) REFERENCES kelas(kelas_id) ON DELETE CASCADE,
  UNIQUE KEY unique_review (user_id, kelas_id)
);

-- 10. Tabel Modul_Saya
CREATE TABLE IF NOT EXISTS modul_saya (
  modul_id INT AUTO_INCREMENT PRIMARY KEY,
  kelas_id INT NOT NULL,
  judul_modul VARCHAR(200) NOT NULL,
  urutan INT NOT NULL,
  deskripsi TEXT,
  FOREIGN KEY (kelas_id) REFERENCES kelas(kelas_id) ON DELETE CASCADE
);

-- 11. Tabel Material
CREATE TABLE IF NOT EXISTS material (
  material_id INT AUTO_INCREMENT PRIMARY KEY,
  modul_id INT NOT NULL,
  tipe ENUM('video', 'text', 'pdf', 'quiz') DEFAULT 'text',
  judul VARCHAR(200) NOT NULL,
  konten TEXT,
  durasi INT DEFAULT 0,
  urutan INT NOT NULL,
  FOREIGN KEY (modul_id) REFERENCES modul_saya(modul_id) ON DELETE CASCADE
);

-- Selesai! Semua tabel telah dibuat.
