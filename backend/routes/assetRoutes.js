const express = require('express');
const router = express.Router();
const {
  getAssets,
  addAsset,
  transferAsset,
  assignAsset,
  getSummary
} = require('../controllers/assetController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getAssets);

router.route('/purchases')
  .post(protect, authorize('Admin', 'Commander', 'Logistics Officer'), addAsset);

router.route('/transfers')
  .post(protect, authorize('Admin', 'Commander', 'Logistics Officer'), transferAsset);

router.route('/assignments')
  .post(protect, authorize('Admin', 'Commander'), assignAsset);

router.route('/summary')
  .get(protect, getSummary);

module.exports = router;
