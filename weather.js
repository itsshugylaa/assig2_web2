const express = require('express');
const axios = require('axios');
const router = express.Router();


router.get('/', async (req, res) => {
const city = req.query.city;


try {
const response = await axios.get(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${process.env.OPENWEATHER_API_KEY}`
);


const data = response.data;


res.json({
temperature: data.main.temp,
description: data.weather[0].description,
coordinates: data.coord,
feelsLike: data.main.feels_like,
windSpeed: data.wind.speed,
country: data.sys.country,
rainLast3Hours: data.rain ? data.rain['3h'] : 0
});
} catch (error) {
res.status(500).json({ error: 'Weather data not found' });
}
});


module.exports = router;