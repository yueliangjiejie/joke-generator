const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// MongoDB 连接
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/joke-generator';

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB 连接成功'))
.catch((err) => console.log('❌ MongoDB 连接失败:', err));

// 导入路由
const jokeRoutes = require('./routes/jokes');
app.use('/api/jokes', jokeRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: '✅ 服务正常运行' });
});

// 启动服务器
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
});
