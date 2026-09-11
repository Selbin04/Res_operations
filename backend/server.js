import express from 'express'
import { PORT } from './config/index.js'
import router from './routes/routes.js'
import cors from 'cors'

const app = express();

app.use(cors(
    {
        origin: 'http://localhost:5173',
    }
));
app.use(express.json());

app.use('/api', router);



app.listen(PORT,() => {
    console.log(`Server is running on port ${PORT}`);
})