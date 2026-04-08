const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/echannel');
        
        const adminExists = await User.findOne({ email: 'admin@echannel.com' });
        
        if (adminExists) {
            console.log('Admin already exists!');
        } else {
            await User.create({
                name: 'System Admin',
                email: 'admin@echannel.com',
                password: 'adminpassword123',
                role: 'admin'
            });
            console.log('Admin account created successfully!');
        }
        process.exit();
    } catch (error) {
        console.error('Error seeding admin:', error.message);
        process.exit(1);
    }
};

seedAdmin();
