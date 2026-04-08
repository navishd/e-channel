const Appointment = require('../models/Appointment');
const sendEmail = require('../utils/sendEmail');

// @desc    Create new appointment
// @route   POST /api/appointments
// @access  Private
const createAppointment = async (req, res) => {
    const { doctorId, date, time } = req.body;

    try {
        const appointment = new Appointment({
            patientId: req.user._id,
            doctorId,
            date,
            time,
        });

        const createdAppointment = await appointment.save();

        // Send email to admin
        try {
            const adminEmail = process.env.ADMIN_EMAIL || 'admin@echannel.com';
            const message = `A new appointment has been booked!\n\nPatient Name: ${req.user.name}\nPatient Email: ${req.user.email}\nDoctor ID: ${doctorId}\nDate: ${date}\nTime: ${time}\n\nPlease check the admin dashboard for details.`;
            
            await sendEmail({
                email: adminEmail,
                subject: 'New Patient Appointment Booked',
                message: message
            });
        } catch (emailError) {
            console.error('Email sending failed:', emailError);
        }

        res.status(201).json(createdAppointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
    try {
        let appointments;
        if (req.user.role === 'admin') {
            appointments = await Appointment.find({}).populate('patientId', 'name email').populate('doctorId', 'name specialization');
        } else {
            appointments = await Appointment.find({ patientId: req.user._id }).populate('doctorId', 'name specialization fee');
        }
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Private
const updateAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (appointment) {
            // Patient can only cancel their own
            if (req.user.role === 'patient' && req.body.status === 'Cancelled' && appointment.patientId.toString() === req.user._id.toString()) {
                appointment.status = 'Cancelled';
            } 
            // Admin can approve/reject/cancel
            else if (req.user.role === 'admin') {
                appointment.status = req.body.status || appointment.status;
            } else {
                return res.status(403).json({ message: 'Not authorized to update this appointment' });
            }

            const updatedAppointment = await appointment.save();
            res.json(updatedAppointment);
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete appointment
// @route   DELETE /api/appointments/:id
// @access  Private/Admin
const deleteAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);

        if (appointment) {
            await Appointment.deleteOne({ _id: appointment._id });
            res.json({ message: 'Appointment removed' });
        } else {
            res.status(404).json({ message: 'Appointment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createAppointment, getAppointments, updateAppointment, deleteAppointment };
