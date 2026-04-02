const express = require('express');
const { protect } = require('../middleware/auth');

const router = express.Router();

const notifications = [];

router.get('/', protect, (req, res) => {
  const userNotifs = notifications.filter(n => n.userId === req.user._id.toString());
  res.json({ success: true, notifications: userNotifs });
});

router.put('/:id/read', protect, (req, res) => {
  const notif = notifications.find(n => n.id === req.params.id);
  if (notif) notif.read = true;
  res.json({ success: true });
});

module.exports = router;
