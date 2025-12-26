import express from 'express';
import * as kategoriService from '../services/kategoriKelasService.js';

const router = express.Router();

// GET all kategori
router.get('/', async (req, res) => {
    try {
        const kategori = await kategoriService.getAllKategori();
        res.status(200).json({ success: true, data: kategori });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching kategori', error: error.message });
    }
});

// GET kategori by ID
router.get('/:id', async (req, res) => {
    try {
        const kategori = await kategoriService.getKategoriById(req.params.id);
        if (!kategori) {
            return res.status(404).json({ success: false, message: 'Kategori not found' });
        }
        res.status(200).json({ success: true, data: kategori });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching kategori', error: error.message });
    }
});

// POST create new kategori
router.post('/', async (req, res) => {
    try {
        const newKategori = await kategoriService.createKategori(req.body);
        res.status(201).json({ success: true, message: 'Kategori created successfully', data: newKategori });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating kategori', error: error.message });
    }
});

// PATCH update kategori
router.patch('/:id', async (req, res) => {
    try {
        const updated = await kategoriService.updateKategori(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ success: false, message: 'Kategori not found or no changes made' });
        }
        res.status(200).json({ success: true, message: 'Kategori updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating kategori', error: error.message });
    }
});

// DELETE kategori
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await kategoriService.deleteKategori(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Kategori not found' });
        }
        res.status(200).json({ success: true, message: 'Kategori deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting kategori', error: error.message });
    }
});

export default router;
