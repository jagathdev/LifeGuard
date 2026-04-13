import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import createDonor from './routes/donorRoute.js';
import connectDb from './config/db.js'

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(cors());

app.use(express.json());

app.use('/api/create', createDonor);

connectDb();

app.listen(PORT, () => {
    console.log(`Server Connected http://localhost:${PORT}`)
});

//  http://localhost:5000/api/create/donor
