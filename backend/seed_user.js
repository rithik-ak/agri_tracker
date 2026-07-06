const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/userModel');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const seedUser = async () => {
    try {
        const userExists = await User.findOne({ email: 'test@example.com' });

        if (userExists) {
            console.log('User already exists');
            console.log('Email: test@example.com');
            console.log('Password: password123');
            process.exit();
        }

        await User.create({
            name: 'Test Farmer',
            email: 'test@example.com',
            password: 'password123',
        });

        console.log('User created successfully');
        console.log('Email: test@example.com');
        console.log('Password: password123');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedUser();
