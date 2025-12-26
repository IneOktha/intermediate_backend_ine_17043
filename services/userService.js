import pool from '../config/database.js';

// GET all users
export const getAllUsers = async () => {
    const query = 'SELECT * FROM user ORDER BY created_at DESC';
    const [rows] = await pool.query(query);
    return rows;
};

// GET user by ID
export const getUserById = async (user_id) => {
    const query = 'SELECT * FROM user WHERE user_id = ?';
    const [rows] = await pool.query(query, [user_id]);
    return rows[0];
};

// CREATE new user
export const createUser = async (data) => {
    // Validation
    if (!data.nama) {
        throw new Error("Field 'nama' is required");
    }
    if (!data.email) {
        throw new Error("Field 'email' is required");
    }

    const query = `
    INSERT INTO user (nama, email, password, role, foto_profil, no_hp, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

    const values = [
        data.nama,
        data.email,
        data.password || 'password123',
        data.role || 'murid',
        data.foto_profil || null,
        data.no_hp || null,
        data.status || 'active'
    ];

    const [result] = await pool.query(query, values);
    return { user_id: result.insertId, ...data };
};

// Alias for Mission requirements (INSERT/ADD)
export const addUser = createUser;

// UPDATE user
export const updateUser = async (user_id, data) => {
    const fields = [];
    const values = [];

    if (data.nama !== undefined) {
        fields.push('nama = ?');
        values.push(data.nama);
    }
    if (data.email !== undefined) {
        fields.push('email = ?');
        values.push(data.email);
    }
    if (data.password !== undefined) {
        fields.push('password = ?');
        values.push(data.password);
    }
    if (data.role !== undefined) {
        fields.push('role = ?');
        values.push(data.role);
    }
    if (data.foto_profil !== undefined) {
        fields.push('foto_profil = ?');
        values.push(data.foto_profil);
    }
    if (data.no_hp !== undefined) {
        fields.push('no_hp = ?');
        values.push(data.no_hp);
    }
    if (data.status !== undefined) {
        fields.push('status = ?');
        values.push(data.status);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(user_id);
    const query = `UPDATE user SET ${fields.join(', ')} WHERE user_id = ?`;

    const [result] = await pool.query(query, values);
    return result.affectedRows > 0;
};

// DELETE user
export const deleteUser = async (user_id) => {
    const query = 'DELETE FROM user WHERE user_id = ?';
    const [result] = await pool.query(query, [user_id]);
    return result.affectedRows > 0;
};
