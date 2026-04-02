const express = require('express');
const Trip = require('../models/Trip');
const User = require('../models/User');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { q, type = 'all' } = req.query;
    if (!q) return res.status(400).json({ success: false, message: 'Query required' });

    const regex = new RegExp(q, 'i');
    const results = {};

    if (type === 'all' || type === 'trips') {
      results.trips = await Trip.find({
        isPublic: true,
        $or: [{ title: regex }, { description: regex }, { 'destinations.city': regex }, { 'destinations.country': regex }, { tags: regex }],
      }).populate('organizer', 'name avatar').limit(10);
    }

    if (type === 'all' || type === 'users') {
      results.users = await User.find({
        $or: [{ name: regex }, { location: regex }],
      }).select('name avatar location countriesVisited').limit(10);
    }

    res.json({ success: true, results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
