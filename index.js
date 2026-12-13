'use strict';

import express from 'express';
import cors from 'cors';
import jokes from './jokes.json' with { type: 'json' };

const app = express();

app.use(cors());
app.use(express.json());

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

app.post('/jokebook/joke/:category', (req, res) => {

  const category = req.params.category;
  const { joke, response } = req.body ?? {};

  if (!categories.includes(category)) {
    return res.status(400).json({
      error: 'no jokes for category ' + category
    });
  }

  if (typeof joke !== 'string' || !joke.trim() ||
      typeof response !== 'string' || !response.trim()) {
    return res.status(400).json({
      error: 'joke and response must be not empty'
    });
  }

  const newJoke = { joke, response };

  jokes[category].push(newJoke);

  return res.status(201).json({
    message: 'Joke added'
  });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});