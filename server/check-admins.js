const mongoose = require('mongoose');
const User = require('./src/models/User');
const fs = require('fs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap';

async function run() {
    try {
        await mongoose.connect(MONGO_URI);
        const users = await User.find({ role: 'admin' });
        let out = '--- ADMIN USERS ---\n';
        for (const u of users) {
            out += `EMAIL: ${u.email}\n`;
            out += `NAME: ${u.name}\n`;
        }
        out += '--- END ---\n';
        fs.writeFileSync('admins.txt', out);
    } catch (err) {
        fs.writeFileSync('admins.txt', err.message);
    } finally {
        await mongoose.connection.close();
    }
}
run();
