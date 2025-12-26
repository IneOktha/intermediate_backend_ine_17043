import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';

// Import Routes
import userRoutes from './routes/userRoutes.js';
import tutorRoutes from './routes/tutorRoutes.js';
import kategoriKelasRoutes from './routes/kategoriKelasRoutes.js';
import kelasRoutes from './routes/kelasRoutes.js';
import kelasSayaRoutes from './routes/kelasSayaRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import pembayaranRoutes from './routes/pembayaranRoutes.js';
import pretestRoutes from './routes/pretestRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import modulSayaRoutes from './routes/modulSayaRoutes.js';
import materialRoutes from './routes/materialRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/user', userRoutes);
app.use('/api/tutor', tutorRoutes);
app.use('/api/kategori', kategoriKelasRoutes);
app.use('/api/course', kelasRoutes);
app.use('/api/my-course', kelasSayaRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/payment', pembayaranRoutes);
app.use('/api/pretest', pretestRoutes);
app.use('/api/review', reviewRoutes);
app.use('/api/modul', modulSayaRoutes);
app.use('/api/material', materialRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to EduCourse API' });
});

// Export app for Vercel
export default app;

// Start Server (only if not running in a serverless environment like Vercel)
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
    const startServer = async () => {
        const isConnected = await testConnection();
        if (isConnected) {
            app.listen(PORT, () => {
                console.log(`🚀 Server running on http://localhost:${PORT}`);
            });
        } else {
            console.error('❌ Server failed to start due to database connection error');
            // Don't exit on Vercel, but log error
            if (!process.env.VERCEL) process.exit(1);
        }
    };
    startServer();
}
