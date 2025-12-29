# Assignment 2: Backend API Integration & Service Development

**Student:** Shugyla Turganbek

## Project Overview

This project is a simple backend application that demonstrates **server-side API integration**. The server fetches real-time weather data from the **OpenWeather API** and additional information from the **News API**, processes the data, and sends clean JSON responses to the frontend.

All third-party API requests are handled **only on the server side**, which keeps API keys secure and follows backend architecture best practices.

---

## Technologies Used

* Node.js
* Express.js
* Axios
* HTML, CSS, JavaScript
* OpenWeather API
* News API

---

## Core Functionality

### Weather API (Server-Side)

The backend retrieves and returns the following weather data:

* Temperature
* Weather description
* Coordinates
* Feels-like temperature
* Wind speed
* Country code
* Rain volume for the last 3 hours

### Additional API (News API)

The News API provides recent news related to the selected city. This improves the usefulness of the application by showing real-world information connected to the location.

---

## Project Structure

```
project/
│── server.js
│── package.json
│── .env
│── routes/
│   ├── weather.js
│   └── news.js
│── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
```

---

## Installation & Run

1. Install dependencies:

```bash
npm install
```

2. Add API keys to `.env` file:

```
OPENWEATHER_API_KEY=9766be2857ec565afdb0753a0f00f37e
NEWS_API_KEY=2cdfab1656b64898911df92f19ba2709
```

3. Start the server:

```bash
npm start
```

4. Open in browser:

```
http://localhost:3000
```

---

## Design Decisions

* API keys are hidden on the backend for security
* Express routes are separated for clean code
* Only required data is sent to the frontend
* Responsive design ensures usability on different devices

---

## Screenshots

### Weather Data, News API
![Weather](screen1.png)

### Postman Test (png1)
![News](screen2.png)

### Postman Test (png2)
![Postman](screen3.png)

---

## Conclusion

This project helped me understand how to integrate external APIs on the backend, organize server-side code, and safely deliver processed data to the frontend. It also improved my understanding of Express routing and real-world API usage.

---

