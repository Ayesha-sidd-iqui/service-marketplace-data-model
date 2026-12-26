require('dotenv').config()
const express = require('express');

const app = express();
app.use(express.json());
const connectDB = require('./db.js');
connectDB(); 

app.get('/', (req, res) => {
  console.log('Hello World! I am  Working');
});

app.listen(process.env.PORT, () => {
  console.log('Server running ');
});