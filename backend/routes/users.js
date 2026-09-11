import { Router } from 'express'

const usersRoutes = Router();

usersRoutes.get('/',(req, res) => {
    res.send('users');
});

export default usersRoutes;