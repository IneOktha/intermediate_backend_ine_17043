import express from 'express';
import * as orderService from '../services/orderService.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const data = await orderService.getAllOrders();
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching orders', error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const data = await orderService.getOrderById(req.params.id);
        if (!data) return res.status(404).json({ success: false, message: 'Order not found' });
        res.status(200).json({ success: true, data });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching order', error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newData = await orderService.createOrder(req.body);
        res.status(201).json({ success: true, message: 'Order created successfully', data: newData });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating order', error: error.message });
    }
});

router.patch('/:id', async (req, res) => {
    try {
        const updated = await orderService.updateOrder(req.params.id, req.body);
        if (!updated) return res.status(404).json({ success: false, message: 'Order not found' });
        res.status(200).json({ success: true, message: 'Order updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating order', error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const deleted = await orderService.deleteOrder(req.params.id);
        if (!deleted) return res.status(404).json({ success: false, message: 'Order not found' });
        res.status(200).json({ success: true, message: 'Order deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting order', error: error.message });
    }
});

export default router;
