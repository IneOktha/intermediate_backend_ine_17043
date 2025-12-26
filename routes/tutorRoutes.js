import express from 'express';
import * as tutorService from '../services/tutorService.js';

const router = express.Router();

// GET all tutors
router.get('/', async (req, res) => {
    try {
        const tutors = await tutorService.getAllTutors();
        res.status(200).json({ success: true, data: tutors });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching tutors', error: error.message });
    }
});

// GET tutor by ID
router.get('/:id', async (req, res) => {
    try {
        const tutor = await tutorService.getTutorById(req.params.id);
        if (!tutor) {
            return res.status(404).json({ success: false, message: 'Tutor not found' });
        }
        res.status(200).json({ success: true, data: tutor });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching tutor', error: error.message });
    }
});

// POST create new tutor
router.post('/', async (req, res) => {
    try {
        const newTutor = await tutorService.createTutor(req.body);
        res.status(201).json({ success: true, message: 'Tutor created successfully', data: newTutor });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating tutor', error: error.message });
    }
});

// PATCH update tutor
router.patch('/:id', async (req, res) => {
    try {
        const updated = await tutorService.updateTutor(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ success: false, message: 'Tutor not found or no changes made' });
        }
        res.status(200).json({ success: true, message: 'Tutor updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating tutor', error: error.message });
    }
});

// DELETE tutor
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await tutorService.deleteTutor(req.params.id);
        if (!deleted) {
            return res.status(404).json({ success: false, message: 'Tutor not found' });
        }
        res.status(200).json({ success: true, message: 'Tutor deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting tutor', error: error.message });
    }
});

export default router;
