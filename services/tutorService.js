import pool from '../config/database.js';

// GET all tutors with user info
export const getAllTutors = async () => {
    const query = `
    SELECT t.*, u.nama, u.email, u.foto_profil, u.no_hp, u.status
    FROM tutor t
    LEFT JOIN user u ON t.user_id = u.user_id
    ORDER BY t.created_at DESC
  `;
    const [rows] = await pool.query(query);
    return rows;
};

// GET tutor by ID
export const getTutorById = async (tutor_id) => {
    const query = `
    SELECT t.*, u.nama, u.email, u.foto_profil, u.no_hp, u.status
    FROM tutor t
    LEFT JOIN user u ON t.user_id = u.user_id
    WHERE t.tutor_id = ?
  `;
    const [rows] = await pool.query(query, [tutor_id]);
    return rows[0];
};

// CREATE new tutor
export const createTutor = async (data) => {
    const query = `
    INSERT INTO tutor (user_id, bio, keahlian, pengalaman, rating)
    VALUES (?, ?, ?, ?, ?)
  `;

    const values = [
        data.user_id,
        data.bio || null,
        data.keahlian || null,
        data.pengalaman || null,
        data.rating || 0.00
    ];

    const [result] = await pool.query(query, values);
    return { tutor_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addTutor = createTutor;

// UPDATE tutor
export const updateTutor = async (tutor_id, data) => {
    const fields = [];
    const values = [];

    if (data.bio !== undefined) {
        fields.push('bio = ?');
        values.push(data.bio);
    }
    if (data.keahlian !== undefined) {
        fields.push('keahlian = ?');
        values.push(data.keahlian);
    }
    if (data.pengalaman !== undefined) {
        fields.push('pengalaman = ?');
        values.push(data.pengalaman);
    }
    if (data.rating !== undefined) {
        fields.push('rating = ?');
        values.push(data.rating);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(tutor_id);
    const query = `UPDATE tutor SET ${fields.join(', ')} WHERE tutor_id = ?`;

    const [result] = await pool.query(query, values);
    return result.affectedRows > 0;
};

// DELETE tutor
export const deleteTutor = async (tutor_id) => {
    const query = 'DELETE FROM tutor WHERE tutor_id = ?';
    const [result] = await pool.query(query, [tutor_id]);
    return result.affectedRows > 0;
};
