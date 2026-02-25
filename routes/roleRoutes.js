const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getRoles,
  getRoleById,
  createRole,
  updateRole,
  deleteRole
} = require('../controllers/roleController');

const router = express.Router();

// All routes here will be protected for now (admin level access can be added later)
router.route('/').get(protect, getRoles).post(protect, createRole);
router.route('/:id').get(protect, getRoleById).put(protect, updateRole).delete(protect, deleteRole);

module.exports = router;