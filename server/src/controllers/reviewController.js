const Review = require('../models/Review');
const Session = require('../models/Session');
const User = require('../models/User');

// @desc    Create a review for a session
// @route   POST /api/reviews
// @access  Private
exports.createReview = async (req, res) => {
    const { sessionId, rating, comment } = req.body;

    try {
        const session = await Session.findById(sessionId);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.status !== 'completed') {
            return res.status(400).json({ message: 'Can only review completed sessions' });
        }

        // requester reviews provider
        if (session.requester.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to review this session' });
        }

        // Check if review already exists
        const existingReview = await Review.findOne({ session: sessionId, reviewer: req.user._id });
        if (existingReview) {
            return res.status(400).json({ message: 'Review already submitted for this session' });
        }

        const review = await Review.create({
            session: sessionId,
            reviewer: req.user._id,
            reviewee: session.provider,
            rating,
            comment
        });

        res.status(201).json(review);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Get reviews for a user
// @route   GET /api/reviews/:userId
// @access  Public
exports.getUserReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ reviewee: req.params.userId })
            .populate('reviewer', 'name avatar')
            .sort({ createdAt: -1 });

        res.json(reviews);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
