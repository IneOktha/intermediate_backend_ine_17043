import pool from '../config/database.js';

// GET all kategori
export const getAllKategori = async () => {
    const query = 'SELECT * FROM kategori_kelas ORDER BY nama_kategori ASC';
    const [rows] = await pool.query(query);
    return rows;
};

// GET kategori by ID
export const getKategoriById = async (kategori_id) => {
    const query = 'SELECT * FROM kategori_kelas WHERE kategori_id = ?';
    const [rows] = await pool.query(query, [kategori_id]);
    return rows[0];
};

// CREATE new kategori
export const createKategori = async (data) => {
    const query = `
    INSERT INTO kategori_kelas (nama_kategori, deskripsi, status)
    VALUES (?, ?, ?)
  `;

    const values = [
        data.nama_kategori,
        data.deskripsi || null,
        data.status || 'active'
    ];

    const [result] = await pool.query(query, values);
    return { kategori_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addKategori = createKategori;

// UPDATE kategori
export const updateKategori = async (kategori_id, data) => {
    const fields = [];
    const values = [];

    if (data.nama_kategori !== undefined) {
        fields.push('nama_kategori = ?');
        values.push(data.nama_kategori);
    }
    if (data.deskripsi !== undefined) {
        fields.push('deskripsi = ?');
        values.push(data.deskripsi);
    }
    if (data.status !== undefined) {
        fields.push('status = ?');
        values.push(data.status);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(kategori_id);
    const query = `UPDATE kategori_kelas SET ${fields.join(', ')} WHERE kategori_id = ?`;

    const [result] = await pool.query(query, values);
    return result.affectedRows > 0;
};

// DELETE kategori
export const deleteKategori = async (kategori_id) => {
    const query = 'DELETE FROM kategori_kelas WHERE kategori_id = ?';
    const [result] = await pool.query(query, [kategori_id]);
    return result.affectedRows > 0;
};
