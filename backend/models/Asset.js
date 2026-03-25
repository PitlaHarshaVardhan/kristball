const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['Vehicle', 'Weapon', 'Communication', 'Medical', 'Supplies'],
  },
  serialNumber: {
    type: String,
    required: true,
    unique: true,
  },
  status: {
    type: String,
    enum: ['Active', 'In Maintenance', 'Decommissioned'],
    default: 'Active',
  },
  currentBase: {
    type: String,
    required: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  purchaseDate: {
    type: Date,
    default: Date.now,
  },
  value: {
    type: Number,
    required: true,
  }
}, { timestamps: true });

const Asset = mongoose.model('Asset', assetSchema);
module.exports = Asset;
