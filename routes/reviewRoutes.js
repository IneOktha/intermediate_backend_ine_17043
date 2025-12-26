import express from 'express';
import * as reviewService from '../services/reviewService.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await reviewService.getAllReviews();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching reviews', error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const data = await reviewService.getReviewById(req.params.id);
        if (!data) return res.status(404).json({ success: false, message: 'Review not found' });
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching review', error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newData = await reviewService.createReview(req.body);
        res.status(201).json({ success: true, message: 'Review created successfully', data: newData });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating review', error: error.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updated = await reviewService.updateReview(req.params.id, req.body);
        if (!updated) return res.status(404).json({ success: false, message: 'Review not found' });
        res.status(200).json({ success: true, message: 'Review updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating review', error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await reviewService.deleteReview(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Review not found' });
        res.status(200).json({ success: true, message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting review', error: error.message });
    }
});

export default router;
