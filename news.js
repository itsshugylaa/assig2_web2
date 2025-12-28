const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async (req, res) => {
  const city = req.query.city;

  try {
    const response = await axios.get(
      `https://newsapi.org/v2/everything?q=${city}&pageSize=3&apiKey=${process.env.NEWS_API_KEY}`
    );

    const articles = response.data.articles.map(article => ({
      title: article.title,
      description: article.description,
      url: article.url
    }));

    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: 'News not found' });
  }
});

module.exports = router;
