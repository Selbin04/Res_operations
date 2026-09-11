import { Router } from 'express'

const performanceRoutes = Router();

performanceRoutes.get('/',(req, res) => {
    res.send('performance');
});

export default performanceRoutes;