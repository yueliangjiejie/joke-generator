const mongoose = require('mongoose');

const jokeSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['冷笑话', '段子', '生活', '职场', '爱情', '技术'],
    default: '段子',
  },
  likes: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Joke', jokeSchema);
