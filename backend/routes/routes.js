import { Router } from 'express'
import itemsRoutes from './items.js'
import ordersRoutes from './order.js'
import usersRoutes from './users.js'
import performanceRoutes from './performance.js'

const router = Router();

router.use('/items',itemsRoutes);
router.use('/orders',ordersRoutes);
router.use('/users',usersRoutes); 
router.use('/performance',performanceRoutes);

export default router;