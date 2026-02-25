const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc    Get all users
// @route   GET /api/users
// @access  Private (Admin only)
const getUsers = asyncHandler(async (req, res) => {
  // Implement search and filtering logic here later based on req.query
  const users = await User.find({}).select('-password').populate('roles', 'name');
  res.json(users);
});

// @desc    Get user by ID
// @route   GET /api/users/:id
// @access  Private (Admin only or user themselves)
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password').populate('roles', 'name');

  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Create a new user
// @route   POST /api/users
// @access  Private (Admin only)
const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, employeeId, department, contactInformation, roles } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please enter all required fields (name, email, password)');
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('User already exists with this email');
  }

  const user = await User.create({
    name,
    email,
    password,
    employeeId,
    department,
    contactInformation,
    roles
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      employeeId: user.employeeId,
      department: user.department,
      isActive: user.isActive,
      roles: user.roles
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Update user details
// @route   PUT /api/users/:id
// @access  Private (Admin only or user themselves for own profile)
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    // Password would be handled by a separate "change password" route or specific logic
    if (req.body.password) {
      user.password = req.body.password; // Mongoose pre-save hook will hash it
    }
    user.employeeId = req.body.employeeId || user.employeeId;
    user.department = req.body.department || user.department;
    user.contactInformation = req.body.contactInformation || user.contactInformation;
    user.isActive = req.body.hasOwnProperty('isActive') ? req.body.isActive : user.isActive;
    user.roles = req.body.roles || user.roles; // Overwrite roles if provided

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      employeeId: updatedUser.employeeId,
      department: updatedUser.department,
      isActive: updatedUser.isActive,
      roles: updatedUser.roles
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Deactivate a user account
// @route   PUT /api/users/:id/deactivate
// @access  Private (Admin only)
const deactivateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    user.isActive = false;
    await user.save();
    res.json({ message: 'User deactivated successfully' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Delete a user account
// @route   DELETE /api/users/:id
// @access  Private (Admin only - careful with this!)
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    await User.deleteOne({ _id: req.params.id }); // Using deleteOne with a query
    res.json({ message: 'User removed' });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

module.exports = { getUsers, getUserById, createUser, updateUser, deactivateUser, deleteUser };