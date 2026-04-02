const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  destinations: [{
    country: { type: String, required: true },
    city: { type: String, required: true },
    coordinates: { lat: Number, lng: Number },
    arrivalDate: Date,
    departureDate: Date,
  }],
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  maxParticipants: { type: Number, required: true, min: 2 },
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  pendingRequests: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  status: { type: String, enum: ['planning', 'open', 'full', 'ongoing', 'completed', 'cancelled'], default: 'open' },
  tags: [{ type: String }],
  budget: {
    min: { type: Number },
    max: { type: Number },
    currency: { type: String, default: 'USD' },
  },
  coverImage: { type: String, default: '' },
  itinerary: [{ day: Number, activity: String, location: String, notes: String }],
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isPublic: { type: Boolean, default: true },
}, { timestamps: true });

tripSchema.index({ 'destinations.country': 1, startDate: 1, status: 1 });
tripSchema.index({ tags: 1 });

module.exports = mongoose.model('Trip', tripSchema);
