const express = require('express');
const Joke = require('../models/Joke');
const router = express.Router();

// 获取随机笑话
router.get('/random', async (req, res) => {
  try {
    const count = await Joke.countDocuments();
    const random = Math.floor(Math.random() * count);
    const joke = await Joke.findOne().skip(random);
    res.json(joke);
  } catch (err) {
    res.status(500).json({ error: '获取笑话失败' });
  }
});

// 获取所有笑话
router.get('/', async (req, res) => {
  try {
    const jokes = await Joke.find().sort({ createdAt: -1 });
    res.json(jokes);
  } catch (err) {
    res.status(500).json({ error: '获取笑话列表失败' });
  }
});

// 按分类获取笑话
router.get('/category/:category', async (req, res) => {
  try {
    const jokes = await Joke.find({ category: req.params.category });
    res.json(jokes);
  } catch (err) {
    res.status(500).json({ error: '获取分类笑话失败' });
  }
});

// 点赞笑话
router.post('/:id/like', async (req, res) => {
  try {
    const joke = await Joke.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    res.json(joke);
  } catch (err) {
    res.status(500).json({ error: '点赞失败' });
  }
});

// 投稿新笑话
router.post('/', async (req, res) => {
  try {
    const { content, category } = req.body;
    if (!content) {
      return res.status(400).json({ error: '笑话内容不能为空' });
    }
    const newJoke = new Joke({
      content,
      category: category || '段子',
    });
    const saved = await newJoke.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: '投稿失败' });
  }
});

module.exports = router;
