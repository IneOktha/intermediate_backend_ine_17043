import express from 'express';
import * as pretestService from '../services/pretestService.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await pretestService.getAllPretest();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching pretest', error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const data = await pretestService.getPretestById(req.params.id);
        if (!data) return res.status(404).json({ success: false, message: 'Pretest not found' });
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching pretest', error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newData = await pretestService.createPretest(req.body);
        res.status(201).json({ success: true, message: 'Pretest created successfully', data: newData });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating pretest', error: error.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updated = await pretestService.updatePretest(req.params.id, req.body);
        if (!updated) return res.status(404).json({ success: false, message: 'Pretest not found' });
        res.status(200).json({ success: true, message: 'Pretest updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating pretest', error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await pretestService.deletePretest(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Pretest not found' });
        res.status(200).json({ success: true, message: 'Pretest deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting pretest', error: error.message });
    }
});

export default router;
