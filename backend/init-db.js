const mongoose = require('mongoose');
const Joke = require('./models/Joke');
const jokes = require('./data/jokes.json');
require('dotenv').config();

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/joke-generator';

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('📦 开始导入笑话数据...');
  await Joke.deleteMany({}); // 清空旧数据
  await Joke.insertMany(jokes);
  console.log('✅ 笑话数据导入成功！');
  process.exit(0);
})
.catch((err) => {
  console.error('❌ 导入失败:', err);
  process.exit(1);
});
