async function getData() {
const city = document.getElementById('city').value;


const weatherRes = await fetch(`/api/weather?city=${city}`);
const weather = await weatherRes.json();


document.getElementById('weather').innerHTML = `
<h3>Weather</h3>
<p>Temperature: ${weather.temperature} °C</p>
<p>Description: ${weather.description}</p>
<p>Feels Like: ${weather.feelsLike}</p>
<p>Wind Speed: ${weather.windSpeed}</p>
<p>Country: ${weather.country}</p>
<p>Rain (3h): ${weather.rainLast3Hours}</p>
`;


const newsRes = await fetch(`/api/news?city=${city}`);
const news = await newsRes.json();


document.getElementById('news').innerHTML = '<h3>News</h3>' +
news.map(n => `<p><a href="${n.url}" target="_blank">${n.title}</a></p>`).join('');
}