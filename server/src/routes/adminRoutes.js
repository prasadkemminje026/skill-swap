const express = require('express');
const router = express.Router();
const { getStats, getAllUsers, updateUserRole, getAllSessions, updateUser, updateSkillStatus, updateSessionAdmin } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');

// Middleware to check if user is admin
const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

router.get('/stats', protect, admin, getStats);
router.get('/users', protect, admin, getAllUsers);
router.get('/sessions', protect, admin, getAllSessions);
router.put('/users/:id', protect, admin, updateUser);
router.put('/users/:userId/skills/:skillName', protect, admin, updateSkillStatus);
router.put('/sessions/:id', protect, admin, updateSessionAdmin);
router.put('/users/:id/role', protect, admin, updateUserRole);

module.exports = router;
