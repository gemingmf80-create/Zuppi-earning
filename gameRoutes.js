const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const gameResults = [];

router.post('/start', authMiddleware, (req, res) => {
  const { gameType, betAmount } = req.body;
  const gameId = Date.now().toString();

  const game = {
    gameId,
    userId: req.user._id,
    gameType,
    betAmount,
    score: 0,
    status: 'ongoing',
  };

  gameResults.push(game);

  res.status(200).json({ message: 'Game started', gameId });
});

router.post('/update-score', authMiddleware, (req, res) => {
  const { gameId, score } = req.body;
  const game = gameResults.find((g) => g.gameId === gameId && g.userId === req.user._id);

  if (!game) return res.status(404).json({ message: 'Game not found' });

  game.score = score;
  res.status(200).json({ message: 'Score updated' });
});

router.post('/end', authMiddleware, (req, res) => {
  const { gameId, finalScore } = req.body;
  const game = gameResults.find((g) => g.gameId === gameId && g.userId === req.user._id);

  if (!game) return res.status(404).json({ message: 'Game not found' });

  game.score = finalScore;
  game.status = 'completed';

  res.status(200).json({ message: 'Game ended', result: game });
});

router.get('/my-games', authMiddleware, (req, res) => {
  const userGames = gameResults.filter((g) => g.userId === req.user._id);
  res.status(200).json({ games: userGames });
});

module.exports = router;