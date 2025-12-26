import pool from '../config/database.js';

// GET all pembayaran with order info
export const getAllPembayaran = async () => {
    const query = `
    SELECT 
      p.*,
      o.user_id,
      o.total_harga as order_total,
      o.status as order_status,
      u.nama as user_nama,
      u.email as user_email
    FROM pembayaran p
    LEFT JOIN \`order\` o ON p.order_id = o.order_id
    LEFT JOIN user u ON o.user_id = u.user_id
    ORDER BY p.tgl_bayar DESC
  `;
    const [rows] = await pool.query(query);
    return rows;
};

// GET pembayaran by ID
export const getPembayaranById = async (pembayaran_id) => {
    const query = `
    SELECT 
      p.*,
      o.user_id,
      o.total_harga as order_total,
      o.status as order_status,
      u.nama as user_nama,
      u.email as user_email
    FROM pembayaran p
    LEFT JOIN \`order\` o ON p.order_id = o.order_id
    LEFT JOIN user u ON o.user_id = u.user_id
    WHERE p.pembayaran_id = ?
  `;
    const [rows] = await pool.query(query, [pembayaran_id]);
    return rows[0];
};

// CREATE new pembayaran
export const createPembayaran = async (data) => {
    const query = `
    INSERT INTO pembayaran (order_id, metode, jumlah, status, bukti)
    VALUES (?, ?, ?, ?, ?)
  `;

    const values = [
        data.order_id,
        data.metode,
        data.jumlah,
        data.status || 'pending',
        data.bukti || null
    ];

    const [result] = await pool.query(query, values);
    return { pembayaran_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addPembayaran = createPembayaran;

// UPDATE pembayaran
export const updatePembayaran = async (pembayaran_id, data) => {
    const fields = [];
    const values = [];

    if (data.metode !== undefined) {
        fields.push('metode = ?');
        values.push(data.metode);
    }
    if (data.jumlah !== undefined) {
        fields.push('jumlah = ?');
        values.push(data.jumlah);
    }
    if (data.status !== undefined) {
        fields.push('status = ?');
        values.push(data.status);
    }
    if (data.bukti !== undefined) {
        fields.push('bukti = ?');
        values.push(data.bukti);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(pembayaran_id);
    const query = `UPDATE pembayaran SET ${fields.join(', ')} WHERE pembayaran_id = ?`;

    const [result] = await pool.query(query, values);
    return result.affectedRows > 0;
};

// DELETE pembayaran
export const deletePembayaran = async (pembayaran_id) => {
    const query = 'DELETE FROM pembayaran WHERE pembayaran_id = ?';
    const [result] = await pool.query(query, [pembayaran_id]);
    return result.affectedRows > 0;
};
