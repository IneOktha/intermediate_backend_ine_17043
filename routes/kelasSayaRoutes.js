import express from 'express';
import * as kelasSayaService from '../services/kelasSayaService.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await kelasSayaService.getAllKelasSaya();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching kelas saya', error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const data = await kelasSayaService.getKelasSayaById(req.params.id);
        if (!data) return res.status(404).json({ success: false, message: 'Enrollment not found' });
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching enrollment', error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newData = await kelasSayaService.createKelasSaya(req.body);
        res.status(201).json({ success: true, message: 'Enrollment created successfully', data: newData });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating enrollment', error: error.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updated = await kelasSayaService.updateKelasSaya(req.params.id, req.body);
        if (!updated) return res.status(404).json({ success: false, message: 'Enrollment not found' });
        res.status(200).json({ success: true, message: 'Enrollment updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating enrollment', error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await kelasSayaService.deleteKelasSaya(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Enrollment not found' });
        res.status(200).json({ success: true, message: 'Enrollment deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting enrollment', error: error.message });
    }
});

export default router;
