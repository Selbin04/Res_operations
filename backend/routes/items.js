import { Router } from 'express'
import pool from '../models/postgres.js'

const itemsRoutes = Router();

itemsRoutes.get('/',async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM items');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
   
});

export default itemsRoutes;