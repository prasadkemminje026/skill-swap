const User = require('../models/User');
const Session = require('../models/Session');
const Transaction = require('../models/Transaction');

// @desc    Get system stats
// @route   GET /api/admin/stats
// @access  Admin
exports.getStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalSessions = await Session.countDocuments();
        const totalCredits = await User.aggregate([
            { $group: { _id: null, total: { $sum: "$credits" } } }
        ]);

        const recentTransactions = await Transaction.find()
            .populate('sender', 'name')
            .populate('receiver', 'name')
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            totalUsers,
            totalSessions,
            totalCreditsBalance: totalCredits[0]?.total || 0,
            recentTransactions
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Admin
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Get all sessions
// @route   GET /api/admin/sessions
// @access  Admin
exports.getAllSessions = async (req, res) => {
    try {
        const sessions = await Session.find()
            .populate('requester', 'name avatar')
            .populate('provider', 'name avatar')
            .sort({ createdAt: -1 });
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Update user profile (admin)
// @route   PUT /api/admin/users/:id
// @access  Admin
exports.updateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true }).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Approve or reject a skill
// @route   PUT /api/admin/users/:userId/skills/:skillName
// @access  Admin
exports.updateSkillStatus = async (req, res) => {
    const { status } = req.body; // 'approved' or 'rejected'
    try {
        const user = await User.findById(req.params.userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const skill = user.skillsOffered.find(s => s.skillName === req.params.skillName);
        if (!skill) return res.status(404).json({ message: 'Skill not found' });

        skill.status = status;
        if (status === 'approved') skill.verifiedAt = Date.now();

        await user.save();
        res.json({ message: `Skill ${status}`, user });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Directly update a session (Admin override)
// @route   PUT /api/admin/sessions/:id
// @access  Admin
exports.updateSessionAdmin = async (req, res) => {
    try {
        const session = await Session.findByIdAndUpdate(req.params.id, req.body, { new: true })
            .populate('requester', 'name email')
            .populate('provider', 'name email');
        res.json(session);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Admin
exports.updateUserRole = async (req, res) => {
    const { role } = req.body;
    try {
        const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
