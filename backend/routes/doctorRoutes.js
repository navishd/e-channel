const express = require('express');
const router = express.Router();
const { getDoctors, getDoctorById, createDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController');
const { protect, admin } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
    .get(getDoctors)
    .post(protect, admin, upload.single('image'), createDoctor);

router.route('/:id')
    .get(getDoctorById)
    .put(protect, admin, upload.single('image'), updateDoctor)
    .delete(protect, admin, deleteDoctor);

module.exports = router;
