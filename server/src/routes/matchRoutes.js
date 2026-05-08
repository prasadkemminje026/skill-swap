const express = require('express');
const router = express.Router();
const { findMatches, searchSkills } = require('../controllers/matchController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, findMatches);
router.get('/search', searchSkills);

module.exports = router;
