import express from 'express';
import * as materialService from '../services/materialService.js';

const router = express.Router();

// GET all material
router.get('/', async (req, res) => {
    try {
        const data = await materialService.getAllMaterial();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching materials', error: error.message });
    }
});

// GET material by ID
router.get('/:id', async (req, res) => {
    try {
        const data = await materialService.getMaterialById(req.params.id);
        if (!data) {
            return res.status(404).json({ success: false, message: 'Material not found' });
        }
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching material', error: error.message });
    }
});

// POST create new material
router.post('/', async (req, res) => {
    try {
        const data = await materialService.createMaterial(req.body);
        res.status(201).json({ success: true, message: 'Material created successfully', data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating material', error: error.message });
    }
});

// PATCH update material
router.patch('/:id', async (req, res) => {
    try {
        const updated = await materialService.updateMaterial(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ success: false, message: 'Material not found or no changes made' });
        }
        res.status(200).json({ success: true, message: 'Material updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating material', error: error.message });
    }
});

// DELETE material
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await materialService.deleteMaterial(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Material not found' });
        }
        res.status(200).json({ success: true, message: 'Material deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting material', error: error.message });
    }
});

export default router;
