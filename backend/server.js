require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const petsRouter = require('./routes/pets');
const uploadRouter = require('./routes/upload');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // allow JSON bodies
app.use(express.urlencoded({ extended: true }));

// connect to DB
connectDB();

// mount api
app.use('/api/pets', petsRouter);
app.use('/api/upload', uploadRouter);

// root health
app.get('/', (req, res) => res.send('Pet Adoption API'));

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
