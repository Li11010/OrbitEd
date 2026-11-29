const express = require('express');
const router = express.Router();
const ChatMessage = require('../models/ChatMessage');
const auth = require('../middleware/auth');

// 获取聊天记录（需要登录）
router.get('/:courseId', auth, async (req, res) => {
  try {
    const { courseId } = req.params;
    const { major = 'cs' } = req.query;
    const messages = await ChatMessage.find({ 
      courseId, 
      major,
      deletedFor: { $ne: req.user._id }
    })
      .populate('author', 'username nickname avatar')
      .sort({ createdAt: 1 })
      .limit(100);
    
    const messagesWithLikes = messages.map(msg => ({
      ...msg.toObject(),
      likesCount: msg.likes.length
    }));
    
    res.json(messagesWithLikes);
  } catch (error) {
    res.status(500).json({ message: '获取消息失败', error: error.message });
  }
});

// 发送消息（需要登录）
router.post('/message', auth, async (req, res) => {
  try {
    const { content, courseId, major, files, quote } = req.body;
    const message = new ChatMessage({
      content,
      author: req.user._id,
      courseId,
      major: major || req.user.major || 'cs',
      files,
      quote
    });
    await message.save();
    await message.populate('author', 'username nickname avatar');
    
    res.status(201).json({
      ...message.toObject(),
      likesCount: 0
    });
  } catch (error) {
    res.status(500).json({ message: '发送失败', error: error.message });
  }
});

// 点赞/取消点赞消息（需要登录）
router.post('/message/:id/like', auth, async (req, res) => {
  try {
    const message = await ChatMessage.findById(req.params.id);
    if (!message) return res.status(404).json({ message: '消息不存在' });
    
    const userId = req.user._id.toString();
    const hasLiked = message.likes.some(id => id.toString() === userId);
    
    if (hasLiked) {
      message.likes = message.likes.filter(id => id.toString() !== userId);
    } else {
      message.likes.push(req.user._id);
    }
    
    await message.save();
    res.json({ likesCount: message.likes.length, hasLiked: !hasLiked });
  } catch (error) {
    res.status(500).json({ message: '点赞失败', error: error.message });
  }
});

// 撤回消息（完全删除，只有作者能撤回）
router.delete('/message/:id', auth, async (req, res) => {
  try {
    const message = await ChatMessage.findById(req.params.id);
    if (!message) return res.status(404).json({ message: '消息不存在' });
    
    if (message.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: '只能撤回自己的消息' });
    }
    
    await ChatMessage.deleteOne({ _id: req.params.id });
    res.json({ message: '撤回成功' });
  } catch (error) {
    res.status(500).json({ message: '撤回失败', error: error.message });
  }
});

// 隐藏消息（仅自己可见，需要登录）
router.post('/message/:id/hide', auth, async (req, res) => {
  try {
    const message = await ChatMessage.findById(req.params.id);
    if (!message) return res.status(404).json({ message: '消息不存在' });
    
    const userId = req.user._id.toString();
    const hasHidden = message.deletedFor.some(id => id.toString() === userId);
    
    if (hasHidden) {
      message.deletedFor = message.deletedFor.filter(id => id.toString() !== userId);
    } else {
      message.deletedFor.push(req.user._id);
    }
    
    await message.save();
    res.json({ hidden: !hasHidden });
  } catch (error) {
    res.status(500).json({ message: '操作失败', error: error.message });
  }
});

module.exports = router;