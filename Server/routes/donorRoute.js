import express from 'express';
import {donorCreate} from '../controler/donor.js';

const Route = express.Router();

Route.post('/donor', donorCreate);

export default Route;


