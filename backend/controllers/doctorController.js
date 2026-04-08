const Doctor = require('../models/Doctor');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
    try {
        const keyword = req.query.keyword
            ? {
                  $or: [
                      { name: { $regex: req.query.keyword, $options: 'i' } },
                      { specialization: { $regex: req.query.keyword, $options: 'i' } },
                  ],
              }
            : {};
        const doctors = await Doctor.find({ ...keyword });
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single doctor
// @route   GET /api/doctors/:id
// @access  Public
const getDoctorById = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (doctor) {
            res.json(doctor);
        } else {
            res.status(404).json({ message: 'Doctor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a doctor
// @route   POST /api/doctors
// @access  Private/Admin
const createDoctor = async (req, res) => {
    let { name, specialization, availableSlots, fee } = req.body;

    // Parse availableSlots if sent as string from FormData
    if (typeof availableSlots === 'string') {
        try {
            availableSlots = JSON.parse(availableSlots);
        } catch(e) {
            availableSlots = [];
        }
    }

    const image = req.file ? `/${req.file.path.replace(/\\/g, '/')}` : '';

    try {
        const doctor = new Doctor({
            name,
            specialization,
            availableSlots,
            fee,
            image,
        });

        const createdDoctor = await doctor.save();
        res.status(201).json(createdDoctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a doctor
// @route   PUT /api/doctors/:id
// @access  Private/Admin
const updateDoctor = async (req, res) => {
    let { name, specialization, availableSlots, fee } = req.body;

    // Parse availableSlots if sent as string from FormData
    if (typeof availableSlots === 'string') {
        try {
            availableSlots = JSON.parse(availableSlots);
        } catch(e) {
            availableSlots = [];
        }
    }

    try {
        const doctor = await Doctor.findById(req.params.id);

        if (doctor) {
            doctor.name = name || doctor.name;
            doctor.specialization = specialization || doctor.specialization;
            
            // if availableSlots were explicitly sent, update them
            if (req.body.availableSlots) {
                doctor.availableSlots = availableSlots;
            }
            
            doctor.fee = fee || doctor.fee;
            
            if (req.file) {
                doctor.image = `/${req.file.path.replace(/\\/g, '/')}`;
            }

            const updatedDoctor = await doctor.save();
            res.json(updatedDoctor);
        } else {
            res.status(404).json({ message: 'Doctor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a doctor
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
const deleteDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);

        if (doctor) {
            await Doctor.deleteOne({ _id: doctor._id });
            res.json({ message: 'Doctor removed' });
        } else {
            res.status(404).json({ message: 'Doctor not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDoctors, getDoctorById, createDoctor, updateDoctor, deleteDoctor };
