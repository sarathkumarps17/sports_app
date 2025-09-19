import { Router } from 'express';
import sportsRoutes from './sports';
import gamesRoutes from './games';

const router: Router = Router();

// Mount route handlers
router.use('/sports', sportsRoutes);
router.use('/games', gamesRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        message: 'Sports API server is running',
        timestamp: new Date().toISOString()
    });
});

export default router;
