const User = require('../models/User');

// Create
exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get All with username filter (includes)
exports.getAllUsers = async (req, res) => {
  try {
    const { username } = req.query;
    let query = { isDeleted: false };
    if (username) {
      query.username = { $regex: username, $options: 'i' };
    }
    const users = await User.find(query).populate('role');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get by ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate('role');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Soft Delete
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.status(200).json({ message: 'User soft deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Enable User
exports.enableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    const user = await User.findOneAndUpdate(
      { email, username, isDeleted: false },
      { status: true },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: 'User not found or information incorrect' });
    res.status(200).json({ message: 'User enabled', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Disable User
exports.disableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    const user = await User.findOneAndUpdate(
      { email, username, isDeleted: false },
      { status: false },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: 'User not found or information incorrect' });
    res.status(200).json({ message: 'User disabled', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all users by Role ID
exports.getUsersByRole = async (req, res) => {
  try {
    const users = await User.find({ role: req.params.id, isDeleted: false }).populate('role');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
