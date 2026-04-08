const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    specialization: {
        type: String,
        required: true,
    },
    image: {
        type: String,
        default: 'https://cdn-icons-png.flaticon.com/512/3774/3774299.png',
    },
    availableSlots: [{
        date: { type: String, required: true }, // Format: YYYY-MM-DD
        time: { type: String, required: true }  // Format: HH:MM
    }],
    fee: {
        type: Number,
        required: true,
    }
}, {
    timestamps: true
});

const Doctor = mongoose.model('Doctor', doctorSchema);
module.exports = Doctor;
