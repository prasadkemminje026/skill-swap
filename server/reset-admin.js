const mongoose = require('mongoose');
const User = require('./src/models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap';

async function resetAdminPassword() {
    try {
        await mongoose.connect(MONGO_URI);
        const adminEmail = 'admin@skillswap.com';
        const newPassword = 'admin123';

        const user = await User.findOne({ email: adminEmail });
        if (user) {
            user.password = newPassword; // Assign plain text, pre-save hook will hash it
            await user.save();
            console.log(`Successfully reset password for ${adminEmail} to: ${newPassword}`);
        } else {
            console.log(`Admin user ${adminEmail} not found.`);
        }
    } catch (err) {
        console.error('Error resetting password:', err);
    } finally {
        await mongoose.connection.close();
    }
}

resetAdminPassword();
