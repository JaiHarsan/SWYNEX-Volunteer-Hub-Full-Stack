const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event reference is required'],
    },
    volunteer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Volunteer reference is required'],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'cancelled'],
      default: 'pending',
    },
    attendanceStatus: {
      type: String,
      enum: ['not-marked', 'attended', 'absent'],
      default: 'not-marked',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes cannot exceed 500 characters'],
      default: '',
    },
  },
  {
    timestamps: {
      createdAt: 'registeredAt',
      updatedAt: 'updatedAt',
    },
  }
);

// Prevent duplicate registration of the same volunteer for the same event
registrationSchema.index({ event: 1, volunteer: 1 }, { unique: true });
registrationSchema.index({ volunteer: 1, status: 1 });

module.exports = mongoose.model('Registration', registrationSchema);
