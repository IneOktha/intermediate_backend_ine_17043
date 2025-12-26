import pool from '../config/database.js';

// GET all material with modul info
export const getAllMaterial = async () => {
    const query = `
    SELECT 
      mat.*,
      m.judul_modul,
      m.kelas_id,
      k.judul_kelas
    FROM material mat
    LEFT JOIN modul_saya m ON mat.modul_id = m.modul_id
    LEFT JOIN kelas k ON m.kelas_id = k.kelas_id
    ORDER BY mat.modul_id, mat.urutan ASC
  `;
    const [rows] = await pool.query(query);
    return rows;
};

// GET material by ID
export const getMaterialById = async (material_id) => {
    const query = `
    SELECT 
      mat.*,
      m.judul_modul,
      m.kelas_id,
      k.judul_kelas
    FROM material mat
    LEFT JOIN modul_saya m ON mat.modul_id = m.modul_id
    LEFT JOIN kelas k ON m.kelas_id = k.kelas_id
    WHERE mat.material_id = ?
  `;
    const [rows] = await pool.query(query, [material_id]);
    return rows[0];
};

// CREATE new material
export const createMaterial = async (data) => {
    const query = `
    INSERT INTO material (modul_id, tipe, judul, konten, durasi, urutan)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

    const values = [
        data.modul_id,
        data.tipe || 'text',
        data.judul,
        data.konten || null,
        data.durasi || 0,
        data.urutan
    ];

    const [result] = await pool.query(query, values);
    return { material_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addMaterial = createMaterial;

// UPDATE material
export const updateMaterial = async (material_id, data) => {
    const fields = [];
    const values = [];

    if (data.tipe !== undefined) {
        fields.push('tipe = ?');
        values.push(data.tipe);
    }
    if (data.judul !== undefined) {
        fields.push('judul = ?');
        values.push(data.judul);
    }
    if (data.konten !== undefined) {
        fields.push('konten = ?');
        values.push(data.konten);
    }
    if (data.durasi !== undefined) {
        fields.push('durasi = ?');
        values.push(data.durasi);
    }
    if (data.urutan !== undefined) {
        fields.push('urutan = ?');
        values.push(data.urutan);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(material_id);
    const query = `UPDATE material SET ${fields.join(', ')} WHERE material_id = ?`;

    const [result] = await pool.query(query, values);
    return result.affectedRows > 0;
};

// DELETE material
export const deleteMaterial = async (material_id) => {
    const query = 'DELETE FROM material WHERE material_id = ?';
    const [result] = await pool.query(query, [material_id]);
    return result.affectedRows > 0;
};
