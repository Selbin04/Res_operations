import { Router } from 'express'

const itemsRoutes = Router();

itemsRoutes.get('/',(req, res) => {
    res.send('items');
});

export default itemsRoutes;