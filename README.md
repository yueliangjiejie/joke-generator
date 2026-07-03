# 😂 笑话生成器

一个完整的、独立的笑话生成器应用 - 使用 Node.js + Express + React + MongoDB 构建。

## ✨ 功能特性

- 🎯 **随机笑话展示** - 每次点击获取一个随机笑话
- 📁 **分类浏览** - 按冷笑话、段子、生活、职场、爱情、技术等分类
- 👍 **点赞功能** - 给喜欢的笑话点赞
- 📋 **复制分享** - 一键复制笑话内容
- ✍️ **用户投稿** - 提交你自己的笑话
- 📊 **统计功能** - 显示已浏览笑话数量
- 🎨 **现代化UI** - 响应式设计，美观易用

## 🏗️ 项目结构

```
joke-generator/
├── backend/                    # Node.js + Express 后端
│   ├── server.js              # 主服务器文件
│   ├── package.json           # 依赖配置
│   ├── .env                   # 环境变量
│   ├── models/
│   │   └── Joke.js            # MongoDB 笑话模型
│   ├── routes/
│   │   └── jokes.js           # API 路由
│   ├── data/
│   │   └── jokes.json         # 初始笑话数据
│   └── init-db.js             # 数据库初始化脚本
├── frontend/                   # React 前端
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js             # 主组件
│       ├── App.css            # 样式
│       └── index.js
└── README.md
```

## 🚀 快速开始

### 前置条件

- Node.js (v14+)
- npm 或 yarn
- MongoDB（本地或云端）

### 1. 安装 MongoDB

**选项 A：本地安装**

- macOS: `brew install mongodb-community`
- Windows: [下载安装](https://www.mongodb.com/try/download/community)
- Linux: `sudo apt-get install mongodb`

**选项 B：云端 MongoDB（推荐）**

1. 访问 [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. 创建免费账户
3. 创建数据库集群
4. 获取连接字符串

### 2. 克隆项目

```bash
git clone https://github.com/yueliangjiejie/joke-generator.git
cd joke-generator
```

### 3. 配置后端

```bash
cd backend
npm install
```

编辑 `.env` 文件：

```env
# 本地 MongoDB
MONGODB_URI=mongodb://localhost:27017/joke-generator

# 或云端 MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/joke-generator

PORT=5000
NODE_ENV=development
```

### 4. 初始化数据库

```bash
node init-db.js
```

你应该看到：
```
📦 开始导入笑话数据...
✅ 笑话数据导入成功！
```

### 5. 启动后端

```bash
npm start
```

看到以下信息说明成功：
```
✅ MongoDB 连接成功
🚀 服务器运行在 http://localhost:5000
```

### 6. 启动前端（新终端）

```bash
cd frontend
npm install
npm start
```

浏览器会自动打开 `http://localhost:3000` 🎉

## 📡 API 文档

### 获取随机笑话

```http
GET /api/jokes/random
```

响应:
```json
{
  "_id": "...",
  "content": "为什么科学家不相信原子？因为原子构成了一切！",
  "category": "冷笑话",
  "likes": 5,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### 获取所有笑话

```http
GET /api/jokes
```

### 按分类获取笑话

```http
GET /api/jokes/category/:category
```

分类: `冷笑话`, `段子`, `生活`, `职场`, `爱情`, `技术`

### 点赞笑话

```http
POST /api/jokes/:id/like
```

### 投稿新笑话

```http
POST /api/jokes
```

请求体:
```json
{
  "content": "这是一个新笑话",
  "category": "段子"
}
```

## 🌐 部署指南

### 部署前端到 Vercel

1. 安装 Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. 部署:
   ```bash
   cd frontend
   vercel
   ```

3. 更新 API 地址:
   在 `frontend/src/App.js` 中修改：
   ```javascript
   const API_URL = 'https://your-backend-url.com/api';
   ```

### 部署后端到 Render

1. 推送代码到 GitHub
2. 访问 [Render.com](https://render.com)
3. 创建新的 Web Service
4. 连接 GitHub 仓库
5. 设置构建命令: `cd backend && npm install`
6. 设置启动命令: `cd backend && npm start`
7. 添加环境变量:
   - `MONGODB_URI`: 你的 MongoDB 连接字符串
   - `PORT`: 5000

### 部署后端到 Railway

1. 访问 [Railway.app](https://railway.app)
2. 创建新项目
3. 连接 GitHub 仓库
4. 设置 `ROOT_DIR`: `backend`
5. 添加 MongoDB 插件或连接外部 MongoDB
6. 部署

## 📝 添加更多笑话

编辑 `backend/data/jokes.json` 文件，添加新的笑话对象：

```json
{
  "content": "你的笑话内容",
  "category": "段子"
}
```

然后重新运行 `node init-db.js` 导入数据。

## 🔧 技术栈

### 后端
- **Express** - Web 框架
- **Mongoose** - MongoDB 对象模型
- **CORS** - 跨域资源共享
- **Dotenv** - 环境变量管理

### 前端
- **React** - UI 框架
- **Axios** - HTTP 客户端
- **CSS3** - 样式

### 数据库
- **MongoDB** - NoSQL 数据库

## 📦 性能优化

- ✅ React 组件化开发
- ✅ 使用 MongoDB 索引提升查询速度
- ✅ 响应式设计，移动端友好
- ✅ 异步/等待处理异步请求
- ✅ 环境变量管理敏感信息

## 🐛 故障排除

### MongoDB 连接失败

```
❌ MongoDB 连接失败
```

检查:
1. MongoDB 服务是否运行
2. 连接字符串是否正确
3. 网络连接

### CORS 错误

后端已配置 CORS，前端可以访问所有来源。如需限制，编辑 `backend/server.js`:

```javascript
app.use(cors({
  origin: 'https://yourdomain.com'
}));
```

### 前后端无法通信

1. 确保后端运行在 `http://localhost:5000`
2. 确保前端的 `API_URL` 配置正确
3. 检查浏览器的开发者工具 Network 标签

## 📄 许可证

MIT License

## 🙌 贡献

欢迎提交 Issues 和 Pull Requests！

## 💬 联系方式

如有问题或建议，请通过 GitHub Issues 联系我。

---

**祝你使用愉快！** 😂
