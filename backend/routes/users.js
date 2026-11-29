const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.put('/profile', auth, async (req, res) => {
  try {
    const { nickname, major } = req.body;
    const updateData = {};

    if (nickname) updateData.nickname = nickname;
    if (major) updateData.major = major;

    const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true });

    res.json({
      user: {
        id: user._id,
        username: user.username,
        nickname: user.nickname,
        avatar: user.avatar,
        major: user.major
      }
    });
  } catch (error) {
    res.status(500).json({ message: '更新失败', error: error.message });
  }
});

router.put('/avatar', auth, async (req, res) => {
  try {
    const { avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { avatar },
      { new: true }
    );

    res.json({ avatar: user.avatar });
  } catch (error) {
    res.status(500).json({ message: '更新头像失败', error: error.message });
  }
});

router.get('/favorites', auth, (req, res) => {
  res.json({ favorites: req.user.favorites });
});

router.post('/favorites/:courseId', auth, async (req, res) => {
  try {
    const { courseId } = req.params;
    const user = await User.findById(req.user._id);

    if (!user.favorites.includes(courseId)) {
      user.favorites.push(courseId);
      await user.save();
    }

    res.json({ favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ message: '收藏失败', error: error.message });
  }
});

router.delete('/favorites/:courseId', auth, async (req, res) => {
  try {
    const { courseId } = req.params;
    const user = await User.findById(req.user._id);

    user.favorites = user.favorites.filter(id => id !== courseId);
    await user.save();

    res.json({ favorites: user.favorites });
  } catch (error) {
    res.status(500).json({ message: '取消收藏失败', error: error.message });
  }
});

module.exports = router;
