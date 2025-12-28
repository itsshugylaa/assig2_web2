const express = require('express');
const cors = require('cors');
require('dotenv').config();


const weatherRoute = require('./routes/weather');
const newsRoute = require('./routes/news');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));


app.use('/api/weather', weatherRoute);
app.use('/api/news', newsRoute);


const PORT = 3000;
app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});