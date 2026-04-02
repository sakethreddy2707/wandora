const express = require('express');
const { createTrip, getTrips, getTripById, joinTrip, updateTrip, deleteTrip } = require('../controllers/tripController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', getTrips);
router.get('/:id', getTripById);
router.post('/', protect, createTrip);
router.put('/:id', protect, updateTrip);
router.delete('/:id', protect, deleteTrip);
router.post('/:id/join', protect, joinTrip);

module.exports = router;
