const asyncHandler = require('express-async-handler');
const Role = require('../models/Role');
const Permission = require('../models/Permission'); // Assuming permissions will be handled

// @desc    Get all roles
// @route   GET /api/roles
// @access  Private (Admin only)
const getRoles = asyncHandler(async (req, res) => {
  const roles = await Role.find({}).populate('permissions', 'name');
  res.json(roles);
});

// @desc    Get role by ID
// @route   GET /api/roles/:id
// @access  Private (Admin only)
const getRoleById = asyncHandler(async (req, res) => {
  const role = await Role.findById(req.params.id).populate('permissions', 'name');

  if (role) {
    res.json(role);
  } else {
    res.status(404);
    throw new Error('Role not found');
  }
});

// @desc    Create a new role
// @route   POST /api/roles
// @access  Private (Admin only)
const createRole = asyncHandler(async (req, res) => {
  const { name, description, permissions } = req.body;

  if (!name) {
    res.status(400);
    throw new Error('Please provide a role name');
  }

  const roleExists = await Role.findOne({ name });

  if (roleExists) {
    res.status(400);
    throw new Error('Role with that name already exists');
  }

  const role = await Role.create({
    name,
    description,
    permissions
  });

  if (role) {
    res.status(201).json({
      _id: role._id,
      name: role.name,
      description: role.description,
      permissions: role.permissions
    });
  } else {
    res.status(400);
    throw new Error('Invalid role data');
  }
});

// @desc    Update role details
// @route   PUT /api/roles/:id
// @access  Private (Admin only)
const updateRole = asyncHandler(async (req, res) => {
  const role = await Role.findById(req.params.id);

  if (role) {
    role.name = req.body.name || role.name;
    role.description = req.body.description || role.description;
    role.permissions = req.body.permissions || role.permissions;

    const updatedRole = await role.save();
    res.json({
      _id: updatedRole._id,
      name: updatedRole.name,
      description: updatedRole.description,
      permissions: updatedRole.permissions
    });
  } else {
    res.status(404);
    throw new Error('Role not found');
  }
});

// @desc    Delete a role
// @route   DELETE /api/roles/:id
// @access  Private (Admin only)
const deleteRole = asyncHandler(async (req, res) => {
  const role = await Role.findById(req.params.id);

  if (role) {
    await Role.deleteOne({ _id: req.params.id });
    res.json({ message: 'Role removed' });
  } else {
    res.status(404);
    throw new Error('Role not found');
  }
});

module.exports = { getRoles, getRoleById, createRole, updateRole, deleteRole };