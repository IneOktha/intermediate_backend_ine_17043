import pool from '../config/database.js';

// GET all kelas with tutor and kategori info
export const getAllKelas = async () => {
    const query = `
    SELECT 
      k.*,
      t.bio as tutor_bio,
      t.keahlian as tutor_keahlian,
      t.rating as tutor_rating,
      u.nama as tutor_nama,
      kat.nama_kategori,
      kat.deskripsi as kategori_deskripsi
    FROM kelas k
    LEFT JOIN tutor t ON k.tutor_id = t.tutor_id
    LEFT JOIN user u ON t.user_id = u.user_id
    LEFT JOIN kategori_kelas kat ON k.kategori_id = kat.kategori_id
    ORDER BY k.created_at DESC
  `;

    const [rows] = await pool.query(query);
    return rows;
};

// GET kelas by ID
export const getKelasById = async (kelas_id) => {
    const query = `
    SELECT 
      k.*,
      t.bio as tutor_bio,
      t.keahlian as tutor_keahlian,
      t.rating as tutor_rating,
      u.nama as tutor_nama,
      u.email as tutor_email,
      kat.nama_kategori,
      kat.deskripsi as kategori_deskripsi
    FROM kelas k
    LEFT JOIN tutor t ON k.tutor_id = t.tutor_id
    LEFT JOIN user u ON t.user_id = u.user_id
    LEFT JOIN kategori_kelas kat ON k.kategori_id = kat.kategori_id
    WHERE k.kelas_id = ?
  `;

    const [rows] = await pool.query(query, [kelas_id]);
    return rows[0];
};

// CREATE new kelas
export const createKelas = async (data) => {
    const query = `
    INSERT INTO kelas (tutor_id, kategori_id, judul_kelas, deskripsi, harga, level, thumbnail, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

    const values = [
        data.tutor_id,
        data.kategori_id,
        data.judul_kelas,
        data.deskripsi || null,
        data.harga,
        data.level || 'Beginner',
        data.thumbnail || null,
        data.status || 'draft'
    ];

    const [result] = await pool.query(query, values);
    return { kelas_id: result.insertId, ...data };
};

// Alias for Mission requirements (INSERT/ADD)
export const addKelas = createKelas;

// UPDATE kelas
export const updateKelas = async (kelas_id, data) => {
    const fields = [];
    const values = [];

    // Build dynamic UPDATE query based on provided fields
    if (data.tutor_id !== undefined) {
        fields.push('tutor_id = ?');
        values.push(data.tutor_id);
    }
    if (data.kategori_id !== undefined) {
        fields.push('kategori_id = ?');
        values.push(data.kategori_id);
    }
    if (data.judul_kelas !== undefined) {
        fields.push('judul_kelas = ?');
        values.push(data.judul_kelas);
    }
    if (data.deskripsi !== undefined) {
        fields.push('deskripsi = ?');
        values.push(data.deskripsi);
    }
    if (data.harga !== undefined) {
        fields.push('harga = ?');
        values.push(data.harga);
    }
    if (data.level !== undefined) {
        fields.push('level = ?');
        values.push(data.level);
    }
    if (data.thumbnail !== undefined) {
        fields.push('thumbnail = ?');
        values.push(data.thumbnail);
    }
    if (data.status !== undefined) {
        fields.push('status = ?');
        values.push(data.status);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(kelas_id);
    const query = `UPDATE kelas SET ${fields.join(', ')} WHERE kelas_id = ?`;

    const [result] = await pool.query(query, values);
    return result.affectedRows > 0;
};

// DELETE kelas
export const deleteKelas = async (kelas_id) => {
    const query = 'DELETE FROM kelas WHERE kelas_id = ?';
    const [result] = await pool.query(query, [kelas_id]);
    return result.affectedRows > 0;
};
