'use strict';

import express from 'express';
import cors from 'cors';
import jokes from './jokes.json' with { type: 'json' };

const app = express();

app.use(cors());

//TODO1

const categories = Object.keys(jokes);
app.get('/jokebook/categories', (req, res) => {

  return res.json(categories);

});

app.get('/jokebook/joke/:category', (req, res) => {

  const category = req.params.category;

  if (!categories.includes(category)) {
    return res.status(400).json({
      error: 'no jokes for category ' + category
    });
  }

  const categoryJokes = jokes[category];

  const randomIndex = Math.floor(
    Math.random() * categoryJokes.length
  );

  return res.json(categoryJokes[randomIndex]);

});

app.get('/jokebook/count', (req, res) => {

  const funnyCount = jokes.funnyJoke.length;
  const lameCount = jokes.lameJoke.length;

  return res.json({
    funnyJoke: funnyCount,
    lameJoke: lameCount,
    total: funnyCount + lameCount
  });

});

//TODO2

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});