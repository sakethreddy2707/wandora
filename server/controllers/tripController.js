const Trip = require('../models/Trip');
const { publishEvent } = require('../config/kafka');

exports.createTrip = async (req, res) => {
  try {
    const trip = await Trip.create({ ...req.body, organizer: req.user._id });
    await publishEvent('trip.created', { tripId: trip._id, organizerId: req.user._id });
    res.status(201).json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getTrips = async (req, res) => {
  try {
    const { status, country, page = 1, limit = 10 } = req.query;
    const query = { isPublic: true };
    if (status) query.status = status;
    if (country) query['destinations.country'] = country;

    const trips = await Trip.find(query)
      .populate('organizer', 'name avatar location')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Trip.countDocuments(query);
    res.json({ success: true, trips, total, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getTripById = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id)
      .populate('organizer', 'name avatar bio location')
      .populate('participants', 'name avatar');
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    res.json({ success: true, trip });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.joinTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (trip.participants.includes(req.user._id))
      return res.status(400).json({ success: false, message: 'Already a participant' });
    if (trip.participants.length >= trip.maxParticipants)
      return res.status(400).json({ success: false, message: 'Trip is full' });

    trip.pendingRequests.push(req.user._id);
    await trip.save();

    await publishEvent('trip.joinRequest', { tripId: trip._id, userId: req.user._id, organizerId: trip.organizer });
    res.json({ success: true, message: 'Join request sent' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (trip.organizer.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Not authorized' });

    const updated = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ success: true, trip: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ success: false, message: 'Trip not found' });
    if (trip.organizer.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Not authorized' });

    await trip.deleteOne();
    await publishEvent('trip.deleted', { tripId: req.params.id });
    res.json({ success: true, message: 'Trip deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
