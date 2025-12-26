import pool from '../config/database.js';

// GET all enrollments with user and kelas info
export const getAllKelasSaya = async () => {
  const query = `
    SELECT 
      ks.*,
      u.nama as user_nama,
      u.email as user_email,
      k.judul_kelas,
      k.thumbnail,
      k.level
    FROM kelas_saya ks
    LEFT JOIN user u ON ks.user_id = u.user_id
    LEFT JOIN kelas k ON ks.kelas_id = k.kelas_id
    ORDER BY ks.created_at DESC
  `;
  const [rows] = await pool.query(query);
  return rows;
};

// GET enrollment by ID
export const getKelasSayaById = async (kls_saya_id) => {
  const query = `
    SELECT 
      ks.*,
      u.nama as user_nama,
      u.email as user_email,
      k.judul_kelas,
      k.deskripsi,
      k.thumbnail,
      k.level
    FROM kelas_saya ks
    LEFT JOIN user u ON ks.user_id = u.user_id
    LEFT JOIN kelas k ON ks.kelas_id = k.kelas_id
    WHERE ks.kls_saya_id = ?
  `;
  const [rows] = await pool.query(query, [kls_saya_id]);
  return rows[0];
};

// CREATE new enrollment
export const createKelasSaya = async (data) => {
  const query = `
    INSERT INTO kelas_saya (user_id, kelas_id, progress, status, tanggal_mulai)
    VALUES (?, ?, ?, ?, ?)
  `;

  const values = [
    data.user_id,
    data.kelas_id,
    data.progress || 0,
    data.status || 'enrolled',
    data.tanggal_mulai || new Date()
  ];

  const [result] = await pool.query(query, values);
  return { kls_saya_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addKelasSaya = createKelasSaya;

// UPDATE enrollment
export const updateKelasSaya = async (kls_saya_id, data) => {
  const fields = [];
  const values = [];

  if (data.progress !== undefined) {
    fields.push('progress = ?');
    values.push(data.progress);
  }
  if (data.status !== undefined) {
    fields.push('status = ?');
    values.push(data.status);
  }
  if (data.tanggal_mulai !== undefined) {
    fields.push('tanggal_mulai = ?');
    values.push(data.tanggal_mulai);
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(kls_saya_id);
  const query = `UPDATE kelas_saya SET ${fields.join(', ')} WHERE kls_saya_id = ?`;

  const [result] = await pool.query(query, values);
  return result.affectedRows > 0;
};

// DELETE enrollment
export const deleteKelasSaya = async (kls_saya_id) => {
  const query = 'DELETE FROM kelas_saya WHERE kls_saya_id = ?';
  const [result] = await pool.query(query, [kls_saya_id]);
  return result.affectedRows > 0;
};
