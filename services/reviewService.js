import pool from '../config/database.js';

// GET all reviews with user and kelas info
export const getAllReviews = async () => {
  const query = `
    SELECT 
      r.*,
      u.nama as user_nama,
      u.email as user_email,
      k.judul_kelas,
      k.thumbnail
    FROM review r
    LEFT JOIN user u ON r.user_id = u.user_id
    LEFT JOIN kelas k ON r.kelas_id = k.kelas_id
    ORDER BY r.created_at DESC
  `;
  const [rows] = await pool.query(query);
  return rows;
};

// GET review by ID
export const getReviewById = async (review_id) => {
  const query = `
    SELECT 
      r.*,
      u.nama as user_nama,
      u.email as user_email,
      u.foto_profil as user_foto,
      k.judul_kelas,
      k.thumbnail
    FROM review r
    LEFT JOIN user u ON r.user_id = u.user_id
    LEFT JOIN kelas k ON r.kelas_id = k.kelas_id
    WHERE r.review_id = ?
  `;
  const [rows] = await pool.query(query, [review_id]);
  return rows[0];
};

// CREATE new review
export const createReview = async (data) => {
  const query = `
    INSERT INTO review (user_id, kelas_id, rating, komentar)
    VALUES (?, ?, ?, ?)
  `;

  const values = [
    data.user_id,
    data.kelas_id,
    data.rating,
    data.komentar || null
  ];

  const [result] = await pool.query(query, values);
  return { review_id: result.insertId, ...data };
};

// Alias for Mission requirements
export const addReview = createReview;

// UPDATE review
export const updateReview = async (review_id, data) => {
  const fields = [];
  const values = [];

  if (data.rating !== undefined) {
    fields.push('rating = ?');
    values.push(data.rating);
  }
  if (data.komentar !== undefined) {
    fields.push('komentar = ?');
    values.push(data.komentar);
  }

  if (fields.length === 0) {
    throw new Error('No fields to update');
  }

  values.push(review_id);
  const query = `UPDATE review SET ${fields.join(', ')} WHERE review_id = ?`;

  const [result] = await pool.query(query, values);
  return result.affectedRows > 0;
};

// DELETE review
export const deleteReview = async (review_id) => {
  const query = 'DELETE FROM review WHERE review_id = ?';
  const [result] = await pool.query(query, [review_id]);
  return result.affectedRows > 0;
};
