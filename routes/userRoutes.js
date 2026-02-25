const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deactivateUser,
  deleteUser
} = require('../controllers/userController');

const router = express.Router();

// All routes here will be protected for now (admin level access can be added later)
router.route('/').get(protect, getUsers).post(protect, createUser);
router
  .route('/:id')
  .get(protect, getUserById)
  .put(protect, updateUser)
  .delete(protect, deleteUser);

router.put('/:id/deactivate', protect, deactivateUser);

module.exports = router;