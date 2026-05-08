const mongoose = require('mongoose');
const User = require('./src/models/User');
const fs = require('fs');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/skillswap';

async function run() {
    try {
        await mongoose.connect(MONGO_URI);
        const users = await User.find({});
        let out = '--- ALL USERS ---\n';
        for (const u of users) {
            out += `EMAIL: ${u.email}, NAME: ${u.name}, ROLE: ${u.role}\n`;
        }
        out += '--- END ---\n';
        fs.writeFileSync('users.txt', out);
    } catch (err) {
        fs.writeFileSync('users.txt', err.message);
    } finally {
        await mongoose.connection.close();
    }
}
run();
