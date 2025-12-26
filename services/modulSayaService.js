import pool from '../config/database.js';

// GET all modul with kelas info
export const getAllModul = async () => {
  const query = `
    SELECT 
      m.*,
      k.judul_kelas,
      k.level
    FROM modul_saya m
    LEFT JOIN kelas k ON m.kelas_id = k.kelas_id
    ORDER BY m.kelas_id, m.urutan ASC
  `;
  const [rows] = await pool.query(query);
  return rows;
};

// GET modul by ID
export const getModulById = async (modul_id) => {
  const query = `
    SELECT 
      m.*,
      k.judul_kelas,
      k.level,
      k.deskripsi as kelas_deskripsi
    FROM modul_saya m
    LEFT JOIN kelas k ON m.kelas_id = k.kelas_id
    WHERE m.modul_id = ?
  `;
  const [rows] = await pool.query(query, [modul_id]);
  return rows[0];
};

// CREATE new modul
export const createModul = async (data) => {
  const query = `
    INSERT INTO modul_saya (kelas_id, judul_modul, urutan, deskripsi)
    VALUES (?, ?, ?, ?)
  `;

  const values = [
    data.kelas_id,
    data.judul_modul,
    data.urutan,
    data.deskripsi || null
  ];

  const [result] = await pool.query(query, values);
  return { modul_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addModul = createModul;

// UPDATE modul
export const updateModul = async (modul_id, data) => {
  const fields = [];
  const values = [];

  if (data.judul_modul !== undefined) {
    fields.push('judul_modul = ?');
    values.push(data.judul_modul);
  }
  if (data.urutan !== undefined) {
    fields.push('urutan = ?');
    values.push(data.urutan);
  }
  if (data.deskripsi !== undefined) {
    fields.push('deskripsi = ?');
    values.push(data.deskripsi);
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(modul_id);
  const query = `UPDATE modul_saya SET ${fields.join(', ')} WHERE modul_id = ?`;

  const [result] = await pool.query(query, values);
  return result.affectedRows > 0;
};

// DELETE modul
export const deleteModul = async (modul_id) => {
  const query = 'DELETE FROM modul_saya WHERE modul_id = ?';
  const [result] = await pool.query(query, [modul_id]);
  return result.affectedRows > 0;
};
