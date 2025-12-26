import pool from '../config/database.js';

// GET all orders with user info
export const getAllOrders = async () => {
  const query = `
    SELECT 
      o.*,
      u.nama as user_nama,
      u.email as user_email
    FROM \`order\` o
    LEFT JOIN user u ON o.user_id = u.user_id
    ORDER BY o.tanggal_order DESC
  `;
  const [rows] = await pool.query(query);
  return rows;
};

// GET order by ID
export const getOrderById = async (order_id) => {
  const query = `
    SELECT 
      o.*,
      u.nama as user_nama,
      u.email as user_email,
      u.no_hp as user_no_hp
    FROM \`order\` o
    LEFT JOIN user u ON o.user_id = u.user_id
    WHERE o.order_id = ?
  `;
  const [rows] = await pool.query(query, [order_id]);
  return rows[0];
};

// CREATE new order
export const createOrder = async (data) => {
  const query = `
    INSERT INTO \`order\` (user_id, total_harga, status)
    VALUES (?, ?, ?)
  `;

  const values = [
    data.user_id,
    data.total_harga,
    data.status || 'pending'
  ];

  const [result] = await pool.query(query, values);
  return { order_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addOrder = createOrder;

// UPDATE order
export const updateOrder = async (order_id, data) => {
  const fields = [];
  const values = [];

  if (data.total_harga !== undefined) {
    fields.push('total_harga = ?');
    values.push(data.total_harga);
  }
  if (data.status !== undefined) {
    fields.push('status = ?');
    values.push(data.status);
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(order_id);
  const query = `UPDATE \`order\` SET ${fields.join(', ')} WHERE order_id = ?`;

  const [result] = await pool.query(query, values);
  return result.affectedRows > 0;
};

// DELETE order
export const deleteOrder = async (order_id) => {
  const query = 'DELETE FROM `order` WHERE order_id = ?';
  const [result] = await pool.query(query, [order_id]);
  return result.affectedRows > 0;
};
