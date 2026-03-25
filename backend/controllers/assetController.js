const Asset = require('../models/Asset');
const Transfer = require('../models/Transfer');
const Assignment = require('../models/Assignment');

// @desc    Get all assets
// @route   GET /api/assets
// @access  Private
const getAssets = async (req, res) => {
  try {
    const { base, type, search } = req.query;
    
    // Build query
    const query = {};
    if (base) query.currentBase = base;
    if (type) query.type = type;
    if (search) query.name = { $regex: search, $options: 'i' };

    const assets = await Asset.find(query)
      .populate('assignedTo', 'name email base role');
      
    res.json(assets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a newly purchased asset
// @route   POST /api/assets/purchases
// @access  Private (Admin, Commander, Logistics Officer)
const addAsset = async (req, res) => {
  try {
    const { name, type, serialNumber, currentBase, value } = req.body;

    const assetExists = await Asset.findOne({ serialNumber });
    if (assetExists) {
      return res.status(400).json({ message: 'Asset with this serial number already exists' });
    }

    const asset = new Asset({
      name,
      type,
      serialNumber,
      currentBase,
      value: Number(value),
    });

    const createdAsset = await asset.save();
    res.status(201).json(createdAsset);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Transfer an asset to another base
// @route   POST /api/assets/transfers
// @access  Private (Admin, Commander, Logistics Officer)
const transferAsset = async (req, res) => {
  try {
    const { assetId, toBase } = req.body;

    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    // Role check: Only Admin can transfer any asset.
    // Commanders and Logistics can only transfer assets from their own base.
    if (req.user.role !== 'Admin' && asset.currentBase !== req.user.base) {
       return res.status(403).json({ message: 'Not authorized to transfer assets from other bases' });
    }

    const transfer = new Transfer({
      asset: assetId,
      fromBase: asset.currentBase,
      toBase,
      status: 'Completed',     // Auto-complete for simplicity in this version
      requestedBy: req.user._id,
      approvedBy: req.user._id, // Self-approved for simplicity
      dateCompleted: Date.now()
    });

    await transfer.save();

    // Update the asset's current base
    asset.currentBase = toBase;
    await asset.save();

    res.status(201).json({ message: 'Transfer successful', transfer, asset });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Assign an asset to personnel
// @route   POST /api/assets/assignments
// @access  Private (Admin, Commander)
const assignAsset = async (req, res) => {
  try {
    const { assetId, assignedToId, notes } = req.body;

    const asset = await Asset.findById(assetId);
    if (!asset) {
      return res.status(404).json({ message: 'Asset not found' });
    }

    // If currently assigned, return it first
    if (asset.assignedTo) {
       const activeAssignment = await Assignment.findOne({ asset: assetId, status: 'Active' });
       if (activeAssignment) {
           activeAssignment.status = 'Returned';
           activeAssignment.returnDate = Date.now();
           await activeAssignment.save();
       }
    }

    const assignment = new Assignment({
      asset: assetId,
      assignedTo: assignedToId,
      assignedBy: req.user._id,
      notes,
    });

    await assignment.save();

    asset.assignedTo = assignedToId;
    await asset.save();

    res.status(201).json({ message: 'Assignment successful', assignment, asset });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get dashboard summary
// @route   GET /api/assets/summary
// @access  Private
const getSummary = async (req, res) => {
  try {
    // Total assets
    const totalAssets = await Asset.countDocuments();
    
    // Total Value
    const assets = await Asset.find({});
    const totalValue = assets.reduce((acc, item) => acc + item.value, 0);

    // Group by status
    const statusCounts = await Asset.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Group by type
    const typeCounts = await Asset.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);
    
    // Recent Transfers
    const recentTransfers = await Transfer.find()
      .populate('asset', 'name serialNumber')
      .populate('requestedBy', 'name')
      .sort({ dateRequested: -1 })
      .limit(5);

    res.json({
        totalAssets,
        totalValue,
        statusCounts,
        typeCounts,
        recentTransfers
    });
  } catch (error) {
     res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAssets,
  addAsset,
  transferAsset,
  assignAsset,
  getSummary
};
