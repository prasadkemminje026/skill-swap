const User = require('../models/User');

// @desc    Get current user profile
// @route   GET /api/profile/me
// @access  Private
exports.getMe = async (req, res) => {
    try {
        // req.user is set by auth middleware
        const user = await User.findById(req.user._id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Update user profile (bio, skills)
// @route   PUT /api/profile
// @access  Private
exports.updateProfile = async (req, res) => {
    const { name, bio, skillsOffered, skillsWanted } = req.body;

    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = name || user.name;
            // If we add bio to the model later, it will be handled here
            // user.bio = bio || user.bio;

            if (skillsOffered) user.skillsOffered = skillsOffered;
            if (skillsWanted) user.skillsWanted = skillsWanted;

            const updatedUser = await user.save();

            // Return user without password
            const userResponse = updatedUser.toObject();
            delete userResponse.password;

            res.json(userResponse);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Get all profiles (Public for exploration)
// @route   GET /api/profile
// @access  Public
exports.getAllProfiles = async (req, res) => {
    try {
        const profiles = await User.find().select('-password -email');
        res.json(profiles);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Get profile by ID
// @route   GET /api/profile/:id
// @access  Public
exports.getProfileById = async (req, res) => {
    try {
        const profile = await User.findById(req.params.id).select('-password -email');
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json(profile);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ message: 'Profile not found' });
        }
        res.status(500).json({ message: 'Server error' });
    }
};
