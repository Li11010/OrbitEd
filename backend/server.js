require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const Course = require('./models/Course');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// 静态文件服务 —— 提供项目根目录下的所有 HTML/CSS/JS 文件
app.use(express.static(path.join(__dirname, '..')));

// 连接 MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB 已连接'))
  .catch(err => console.error('❌ MongoDB 连接失败:', err));

// 引入路由
const authRouter = require('./routes/auth');
const usersRouter = require('./routes/users');
const discussionsRouter = require('./routes/discussions');
const chatRouter = require('./routes/chat');

// 挂载路由
app.use('/api/auth', authRouter);
app.use('/api/users', usersRouter);
app.use('/api/discussions', discussionsRouter);
app.use('/api/chat', chatRouter);

// API：获取所有课程（公开）
app.get('/api/courses', async (req, res) => {
  try {
    const courses = await Course.find({});
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: '获取课程失败', error: error.message });
  }
});

// API：按专业获取课程（公开）
app.get('/api/courses/major/:major', async (req, res) => {
  try {
    const { major } = req.params;
    const courses = await Course.find({ major });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: '获取课程失败', error: error.message });
  }
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ message: '学途导航 API 服务运行中' });
});

// 启动服务器
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
});