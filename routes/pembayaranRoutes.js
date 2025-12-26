import express from 'express';
import * as pembayaranService from '../services/pembayaranService.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await pembayaranService.getAllPembayaran();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching pembayaran', error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const data = await pembayaranService.getPembayaranById(req.params.id);
        if (!data) return res.status(404).json({ success: false, message: 'Pembayaran not found' });
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching pembayaran', error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newData = await pembayaranService.createPembayaran(req.body);
        res.status(201).json({ success: true, message: 'Pembayaran created successfully', data: newData });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating pembayaran', error: error.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updated = await pembayaranService.updatePembayaran(req.params.id, req.body);
        if (!updated) return res.status(404).json({ success: false, message: 'Pembayaran not found' });
        res.status(200).json({ success: true, message: 'Pembayaran updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating pembayaran', error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await pembayaranService.deletePembayaran(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Pembayaran not found' });
        res.status(200).json({ success: true, message: 'Pembayaran deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting pembayaran', error: error.message });
    }
});

export default router;
