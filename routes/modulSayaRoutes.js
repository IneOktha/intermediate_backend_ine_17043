import express from 'express';
import * as modulSayaService from '../services/modulSayaService.js';

const router = express.Router();

// GET all modul
router.get('/', async (req, res) => {
    try {
        const data = await modulSayaService.getAllModul();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching modules', error: error.message });
    }
});

// GET modul by ID
router.get('/:id', async (req, res) => {
    try {
        const data = await modulSayaService.getModulById(req.params.id);
        if (!data) {
            return res.status(404).json({ success: false, message: 'Module not found' });
        }
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching module', error: error.message });
    }
});

// POST create new modul
router.post('/', async (req, res) => {
    try {
        const data = await modulSayaService.createModul(req.body);
        res.status(201).json({ success: true, message: 'Module created successfully', data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating module', error: error.message });
    }
});

// PATCH update modul
router.patch('/:id', async (req, res) => {
    try {
        const updated = await modulSayaService.updateModul(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ success: false, message: 'Module not found or no changes made' });
        }
        res.status(200).json({ success: true, message: 'Module updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating module', error: error.message });
    }
});

// DELETE modul
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await modulSayaService.deleteModul(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Module not found' });
        }
        res.status(200).json({ success: true, message: 'Module deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting module', error: error.message });
    }
});

export default router;
