const express = require('express');
require('dotenv').config(); 
const authRoutes = require('./routes/auth.routes'); 

const app = express();
const PORT = process.env.PORT || 3333;

app.use(express.json()); 

app.get('/', (req, res) => {
    res.send({ status: 'OK', version: '1.0.0', message: 'Welcome to Flemingo Backend!' });
});

app.use('/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log(`Backend URL: http://localhost:${PORT}`);
});