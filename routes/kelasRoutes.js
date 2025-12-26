import express from 'express';
import * as kelasService from '../services/kelasService.js';

const router = express.Router();

// GET all kelas
router.get('/', async (req, res) => {
    try {
        const kelas = await kelasService.getAllKelas();
        res.status(200).json({
            success: true,
            data: kelas
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching kelas',
            error: error.message
        });
    }
});

// GET kelas by ID
router.get('/:id', async (req, res) => {
    try {
        const kelas = await kelasService.getKelasById(req.params.id);

        if (!kelas) {
            return res.status(404).json({
                success: false,
                message: 'Kelas not found'
            });
        }

        res.status(200).json({
            success: true,
            data: kelas
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching kelas',
            error: error.message
        });
    }
});

// POST create new kelas
router.post('/', async (req, res) => {
    try {
        const newKelas = await kelasService.createKelas(req.body);
        res.status(201).json({
            success: true,
            message: 'Kelas created successfully',
            data: newKelas
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error creating kelas',
            error: error.message
        });
    }
});

// PATCH update kelas
router.patch('/:id', async (req, res) => {
    try {
        const updated = await kelasService.updateKelas(req.params.id, req.body);

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: 'Kelas not found or no changes made'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Kelas updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error updating kelas',
            error: error.message
        });
    }
});

// DELETE kelas
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await kelasService.deleteKelas(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: 'Kelas not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Kelas deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error deleting kelas',
            error: error.message
        });
    }
});

export default router;
