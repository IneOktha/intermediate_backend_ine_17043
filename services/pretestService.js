import pool from '../config/database.js';

// GET all pretest with kelas info
export const getAllPretest = async () => {
    const query = `
    SELECT 
      p.*,
      k.judul_kelas,
      k.level
    FROM pretest p
    LEFT JOIN kelas k ON p.kelas_id = k.kelas_id
    ORDER BY p.pretest_id DESC
  `;
    const [rows] = await pool.query(query);
    return rows;
};

// GET pretest by ID
export const getPretestById = async (pretest_id) => {
    const query = `
    SELECT 
      p.*,
      k.judul_kelas,
      k.level,
      k.deskripsi as kelas_deskripsi
    FROM pretest p
    LEFT JOIN kelas k ON p.kelas_id = k.kelas_id
    WHERE p.pretest_id = ?
  `;
    const [rows] = await pool.query(query, [pretest_id]);
    return rows[0];
};

// CREATE new pretest
export const createPretest = async (data) => {
    const query = `
    INSERT INTO pretest (kelas_id, pertanyaan, tipe_soal, jawaban, skor)
    VALUES (?, ?, ?, ?, ?)
  `;

    const values = [
        data.kelas_id,
        data.pertanyaan,
        data.tipe_soal || 'multiple_choice',
        data.jawaban || null,
        data.skor || 0
    ];

    const [result] = await pool.query(query, values);
    return { pretest_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addPretest = createPretest;

// UPDATE pretest
export const updatePretest = async (pretest_id, data) => {
    const fields = [];
    const values = [];

    if (data.pertanyaan !== undefined) {
        fields.push('pertanyaan = ?');
        values.push(data.pertanyaan);
    }
    if (data.tipe_soal !== undefined) {
        fields.push('tipe_soal = ?');
        values.push(data.tipe_soal);
    }
    if (data.jawaban !== undefined) {
        fields.push('jawaban = ?');
        values.push(data.jawaban);
    }
    if (data.skor !== undefined) {
        fields.push('skor = ?');
        values.push(data.skor);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(pretest_id);
    const query = `UPDATE pretest SET ${fields.join(', ')} WHERE pretest_id = ?`;

    const [result] = await pool.query(query, values);
    return result.affectedRows > 0;
};

// DELETE pretest
export const deletePretest = async (pretest_id) => {
    const query = 'DELETE FROM pretest WHERE pretest_id = ?';
    const [result] = await pool.query(query, [pretest_id]);
    return result.affectedRows > 0;
};
