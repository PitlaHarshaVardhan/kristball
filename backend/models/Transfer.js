const mongoose = require('mongoose');

const transferSchema = new mongoose.Schema({
  asset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset',
    required: true,
  },
  fromBase: {
    type: String,
    required: true,
  },
  toBase: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'In Transit', 'Completed'],
    default: 'Pending',
  },
  requestedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  dateRequested: {
    type: Date,
    default: Date.now,
  },
  dateCompleted: {
    type: Date,
  }
}, { timestamps: true });

const Transfer = mongoose.model('Transfer', transferSchema);
module.exports = Transfer;
