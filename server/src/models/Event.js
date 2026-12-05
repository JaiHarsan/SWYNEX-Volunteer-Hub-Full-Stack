const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    organization: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Organization',
      required: [true, 'Organization reference is required'],
    },
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
      minlength: [3, 'Event title must be at least 3 characters'],
      maxlength: [160, 'Event title cannot exceed 160 characters'],
    },
    description: {
      type: String,
      required: [true, 'Event description is required'],
      trim: true,
      maxlength: [3000, 'Event description cannot exceed 3000 characters'],
    },
    category: {
      type: String,
      required: [true, 'Event category is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Event location is required'],
      trim: true,
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required'],
    },
    capacity: {
      type: Number,
      required: [true, 'Volunteer capacity is required'],
      min: [1, 'Capacity must be at least 1'],
    },
    registrationCount: {
      type: Number,
      default: 0,
      min: [0, 'Registration count cannot be negative'],
    },
    imageUrl: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'cancelled', 'completed'],
      default: 'draft',
    },
  },
  {
    timestamps: true,
  }
);

eventSchema.index({ status: 1, startDate: 1 });
eventSchema.index({ organization: 1, status: 1 });
eventSchema.index({ category: 1, location: 1 });

eventSchema.pre('validate', function validateEventDates(next) {
  if (this.startDate && this.endDate && this.endDate < this.startDate) {
    this.invalidate('endDate', 'End date must be on or after the start date.');
  }
  if (this.registrationCount > this.capacity) {
    this.invalidate('registrationCount', 'Registration count cannot exceed event capacity.');
  }
  return next();
});

module.exports = mongoose.model('Event', eventSchema);
