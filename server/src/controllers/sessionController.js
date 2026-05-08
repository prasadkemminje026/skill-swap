const Session = require('../models/Session');
const User = require('../models/User');

// @desc    Create a new session request
// @route   POST /api/sessions
// @access  Private
exports.createSession = async (req, res) => {
    const { providerId, skill, scheduledAt, note } = req.body;

    try {
        if (req.user._id.toString() === providerId) {
            return res.status(400).json({ message: 'Cannot request a session with yourself' });
        }

        const provider = await User.findById(providerId);
        if (!provider) {
            return res.status(404).json({ message: 'Provider not found' });
        }

        const skillInfo = provider.skillsOffered.find(s => s.skillName === skill);
        const cost = skillInfo ? skillInfo.creditsPerSession : 1;

        if (req.user.credits < cost) {
            return res.status(400).json({ message: `Insufficient credits. This session requires ${cost} credits.` });
        }

        const session = await Session.create({
            requester: req.user._id,
            provider: providerId,
            skill,
            cost,
            scheduledAt,
            note
        });

        res.status(201).json(session);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Get my sessions (incoming and outgoing)
// @route   GET /api/sessions
// @access  Private
exports.getSessions = async (req, res) => {
    try {
        const sessions = await Session.find({
            $or: [{ requester: req.user._id }, { provider: req.user._id }]
        })
            .populate('requester', 'name email')
            .populate('provider', 'name email')
            .sort({ scheduledAt: 1 }); // Sort by upcoming

        const incoming = sessions.filter(s => s.provider._id.toString() === req.user._id.toString());
        const outgoing = sessions.filter(s => s.requester._id.toString() === req.user._id.toString());

        res.json({ incoming, outgoing });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// @desc    Update session status (Accept, Reject, Complete)
// @route   PUT /api/sessions/:id
// @access  Private
exports.updateSessionStatus = async (req, res) => {
    const { status } = req.body; // accepted, rejected, completed, cancelled

    try {
        const session = await Session.findById(req.params.id);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        // Only provider can accept/reject
        if (status === 'accepted' || status === 'rejected') {
            if (session.provider.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized to update this session' });
            }
        }

        // Either party can cancel
        if (status === 'cancelled') {
            if (session.provider.toString() !== req.user._id.toString() &&
                session.requester.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized to cancel this session' });
            }
        }

        // Logic for completing session and transferring credits
        if (status === 'completed' && session.status !== 'completed') {
            // Only provider or requester can mark as completed? 
            // Usually, both should agree, but for simplicity let's say provider marks as completed.
            if (session.provider.toString() !== req.user._id.toString() &&
                session.requester.toString() !== req.user._id.toString()) {
                return res.status(401).json({ message: 'Not authorized to complete this session' });
            }

            const requester = await User.findById(session.requester);
            const provider = await User.findById(session.provider);

            if (requester.credits < session.cost) {
                return res.status(400).json({ message: 'Requester does not have enough credits' });
            }

            // Transfer 1 credit per session (or based on duration)
            const creditAmount = session.cost;

            requester.credits -= creditAmount;
            provider.credits += creditAmount;

            await requester.save();
            await provider.save();

            // Create Transaction
            const Transaction = require('../models/Transaction');
            await Transaction.create({
                sender: requester._id,
                receiver: provider._id,
                amount: creditAmount,
                type: 'skill_exchange',
                session: session._id,
                description: `Credit exchange for ${session.skill} session`
            });
        }

        session.status = status;
        await session.save();

        res.json(session);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
