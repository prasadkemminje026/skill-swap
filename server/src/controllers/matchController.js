const User = require('../models/User');

// @desc    Find matches based on skills
// @route   GET /api/match
// @access  Private
exports.findMatches = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const mySkillsWanted = user.skillsWanted.map(s => s.skillName);
        const mySkillsOffered = user.skillsOffered.map(s => s.skillName);

        // Find users who offer what I want AND want what I offer (Perfect Match)
        const perfectMatches = await User.find({
            _id: { $ne: user._id }, // Exclude myself
            'skillsOffered.skillName': { $in: mySkillsWanted },
            'skillsWanted.skillName': { $in: mySkillsOffered }
        }).select('-password -email');

        // Find users who offer what I want (Potential Mentors)
        const potentialMentors = await User.find({
            _id: { $ne: user._id },
            'skillsOffered.skillName': { $in: mySkillsWanted },
            _id: { $nin: perfectMatches.map(m => m._id) } // Exclude already found perfect matches
        }).select('-password -email');

        // Find users who want what I offer (Potential Students)
        const potentialStudents = await User.find({
            _id: { $ne: user._id },
            'skillsWanted.skillName': { $in: mySkillsOffered },
            _id: { $nin: perfectMatches.map(m => m._id) } // Exclude perfect matches
        }).select('-password -email');

        res.json({
            perfectMatches,
            potentialMentors,
            potentialStudents
        });

    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Search for skills
// @route   GET /api/match/search?q=react
// @access  Public
exports.searchSkills = async (req, res) => {
    const { q: query, category, minCredits, maxCredits } = req.query;

    try {
        let filter = {};

        if (query) {
            filter['skillsOffered.skillName'] = { $regex: query, $options: 'i' };
        }

        if (category && category !== 'All') {
            filter['skillsOffered.category'] = category;
        }

        if (minCredits || maxCredits) {
            filter['skillsOffered.creditsPerSession'] = {};
            if (minCredits) filter['skillsOffered.creditsPerSession'].$gte = Number(minCredits);
            if (maxCredits) filter['skillsOffered.creditsPerSession'].$lte = Number(maxCredits);
        }

        // Only show approved skills in Explore
        filter['skillsOffered.status'] = 'approved';

        const users = await User.find(filter).select('-password -email');

        // Post-filter the skill arrays to only include approved skills matching criteria
        const filteredUsers = users.map(user => {
            const userData = user.toObject();
            userData.skillsOffered = userData.skillsOffered.filter(s => {
                const matchesStatus = s.status === 'approved';
                const matchesQuery = query ? s.skillName.toLowerCase().includes(query.toLowerCase()) : true;
                const matchesCategory = category && category !== 'All' ? s.category === category : true;
                return matchesStatus && matchesQuery && matchesCategory;
            });
            return userData;
        }).filter(user => user.skillsOffered.length > 0);

        res.json(filteredUsers);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
