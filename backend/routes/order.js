import { Router } from 'express'

const ordersRoutes = Router();

ordersRoutes.get('/',(req, res) => {
    res.send('orders');
});

export default ordersRoutes;