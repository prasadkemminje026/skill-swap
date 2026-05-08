const express = require('express');
const router = express.Router();
const { getMe, updateProfile, getAllProfiles, getProfileById } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

router.get('/me', protect, getMe);
router.get('/transactions', protect, require('../controllers/transactionController').getUserTransactions);
router.put('/', protect, updateProfile);
router.get('/', getAllProfiles); // Public route to explore capabilities
router.get('/:id', getProfileById);

module.exports = router;
