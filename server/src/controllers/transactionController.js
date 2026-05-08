const Transaction = require('../models/Transaction');

exports.getUserTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            $or: [
                { sender: req.user._id },
                { receiver: req.user._id }
            ]
        })
            .populate('sender', 'name avatar')
            .populate('receiver', 'name avatar')
            .sort({ createdAt: -1 });

        res.json(transactions);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
