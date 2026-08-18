const express = require('express');
const adminController = require('../controllers/admin.controller');
const { protect } = require('../middlewares/auth.middleware');
const { requireAdmin } = require('../middlewares/admin.middleware');

const router = express.Router();

// Require both user authentication AND admin guard (username === 'mit-suu' or role === 'admin')
router.use(protect);
router.use(requireAdmin);

/**
 * GET /stats
 * @returns {200} Success - System statistics retrieved
 * @returns {401} Unauthorized - User not authenticated
 * @returns {403} Forbidden - User does not have admin privileges
 * @returns {500} Server Error - Internal server error
 */
router.get('/stats', adminController.getSystemStats);

/**
 * GET /users
 * @returns {200} Success - Users list retrieved
 * @returns {401} Unauthorized - User not authenticated
 * @returns {403} Forbidden - User does not have admin privileges
 * @returns {500} Server Error - Internal server error
 */
router.get('/users', adminController.getUsersList);

/**
 * PUT /users/:userId
 * @returns {200} Success - User updated
 * @returns {400} Bad Request - Invalid user data
 * @returns {401} Unauthorized - User not authenticated
 * @returns {403} Forbidden - User does not have admin privileges
 * @returns {404} Not Found - User not found
 * @returns {500} Server Error - Internal server error
 */
router.put('/users/:userId', adminController.updateUser);

/**
 * DELETE /users/:userId
 * @returns {200} Success - User deleted
 * @returns {401} Unauthorized - User not authenticated
 * @returns {403} Forbidden - User does not have admin privileges
 * @returns {404} Not Found - User not found
 * @returns {500} Server Error - Internal server error
 */
router.delete('/users/:userId', adminController.deleteUser);

/**
 * GET /orders
 * @returns {200} Success - Orders list retrieved
 * @returns {401} Unauthorized - User not authenticated
 * @returns {403} Forbidden - User does not have admin privileges
 * @returns {500} Server Error - Internal server error
 */
router.get('/orders', adminController.getAllOrders);

module.exports = router;