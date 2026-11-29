const express = require('express');
const router = express.Router();
const Thread = require('../models/Thread');
const Reply = require('../models/Reply');
const auth = require('../middleware/auth');

// 获取某课程的帖子列表（公开，无需登录）
router.get('/course/:courseId', async (req, res) => {
  try {
    const { courseId } = req.params;
    const { major = 'cs' } = req.query;
    const threads = await Thread.find({ courseId, major })
      .populate('author', 'username nickname avatar')
      .sort({ createdAt: -1 });
    
    const threadsWithLikes = threads.map(thread => ({
      ...thread.toObject(),
      likesCount: thread.likes.length
    }));
    
    res.json(threadsWithLikes);
  } catch (error) {
    res.status(500).json({ message: '获取帖子失败', error: error.message });
  }
});

// 获取单个帖子及回复（公开，无需登录）
router.get('/thread/:id', async (req, res) => {
  try {
    const thread = await Thread.findById(req.params.id)
      .populate('author', 'username nickname avatar');
    
    if (!thread) return res.status(404).json({ message: '帖子不存在' });
    
    const replies = await Reply.find({ threadId: thread._id })
      .populate('author', 'username nickname avatar')
      .sort({ createdAt: 1 });
    
    const repliesWithLikes = replies.map(reply => ({
      ...reply.toObject(),
      likesCount: reply.likes.length
    }));
    
    res.json({
      thread: {
        ...thread.toObject(),
        likesCount: thread.likes.length
      },
      replies: repliesWithLikes
    });
  } catch (error) {
    res.status(500).json({ message: '获取详情失败', error: error.message });
  }
});

// 发布新帖（需要登录）
router.post('/thread', auth, async (req, res) => {
  try {
    const { title, content, courseId, major } = req.body;
    const thread = new Thread({
      title,
      content,
      author: req.user._id,
      courseId,
      major: major || req.user.major || 'cs'
    });
    await thread.save();
    await thread.populate('author', 'username nickname avatar');
    
    res.status(201).json({
      ...thread.toObject(),
      likesCount: 0
    });
  } catch (error) {
    res.status(500).json({ message: '发布失败', error: error.message });
  }
});

// 回复帖子（需要登录）
router.post('/thread/:id/reply', auth, async (req, res) => {
  try {
    const { content } = req.body;
    const thread = await Thread.findById(req.params.id);
    if (!thread) return res.status(404).json({ message: '帖子不存在' });
    
    const reply = new Reply({
      content,
      author: req.user._id,
      threadId: thread._id
    });
    
    await reply.save();
    await reply.populate('author', 'username nickname avatar');
    
    thread.replyCount += 1;
    await thread.save();
    
    res.status(201).json({
      ...reply.toObject(),
      likesCount: 0
    });
  } catch (error) {
    res.status(500).json({ message: '回复失败', error: error.message });
  }
});

// 点赞/取消点赞帖子（需要登录）
router.post('/thread/:id/like', auth, async (req, res) => {
  try {
    const thread = await Thread.findById(req.params.id);
    if (!thread) return res.status(404).json({ message: '帖子不存在' });
    
    const userId = req.user._id.toString();
    const hasLiked = thread.likes.some(id => id.toString() === userId);
    
    if (hasLiked) {
      thread.likes = thread.likes.filter(id => id.toString() !== userId);
    } else {
      thread.likes.push(req.user._id);
    }
    
    await thread.save();
    res.json({ likesCount: thread.likes.length, hasLiked: !hasLiked });
  } catch (error) {
    res.status(500).json({ message: '点赞失败', error: error.message });
  }
});

// 点赞/取消点赞回复（需要登录）
router.post('/reply/:id/like', auth, async (req, res) => {
  try {
    const reply = await Reply.findById(req.params.id);
    if (!reply) return res.status(404).json({ message: '回复不存在' });
    
    const userId = req.user._id.toString();
    const hasLiked = reply.likes.some(id => id.toString() === userId);
    
    if (hasLiked) {
      reply.likes = reply.likes.filter(id => id.toString() !== userId);
    } else {
      reply.likes.push(req.user._id);
    }
    
    await reply.save();
    res.json({ likesCount: reply.likes.length, hasLiked: !hasLiked });
  } catch (error) {
    res.status(500).json({ message: '点赞失败', error: error.message });
  }
});

module.exports = router;