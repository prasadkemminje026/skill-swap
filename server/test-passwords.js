const mongoose = require('mongoose');
const User = require('./src/models/User');
const bcrypt = require('bcryptjs');
const fs = require('fs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap';

async function run() {
    try {
        await mongoose.connect(MONGO_URI);
        const admin = await User.findOne({ email: 'admin@skillswap.com' });
        if (!admin) {
            fs.writeFileSync('pw-result.txt', 'Admin user not found.');
            return;
        }

        const passwordsToTry = ['admin123', 'admin', 'password', 'password123', 'skillswap', '123456', '12345678'];
        let found = false;
        for (const pw of passwordsToTry) {
            const isMatch = await bcrypt.compare(pw, admin.password);
            if (isMatch) {
                fs.writeFileSync('pw-result.txt', `FOUND! The password is: ${pw}`);
                found = true;
                break;
            }
        }
        if (!found) {
            fs.writeFileSync('pw-result.txt', 'None of the common passwords matched.');
        }
    } catch (err) {
        fs.writeFileSync('pw-result.txt', err.message);
    } finally {
        await mongoose.connection.close();
    }
}
run();
