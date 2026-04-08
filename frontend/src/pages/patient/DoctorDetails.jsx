import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api, { SERVER_URL } from '../../services/api';
import { AuthContext } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import { Calendar, Clock, DollarSign, UserCheck } from 'lucide-react';

const DoctorDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);
    
    const [doctor, setDoctor] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [isBooking, setIsBooking] = useState(false);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const { data } = await api.get(`/doctors/${id}`);
                setDoctor(data);
            } catch (error) {
                toast.error('Failed to load doctor details');
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchDoctor();
    }, [id]);

    const handleBookAppointment = async () => {
        if (!user) {
            toast.error('Please login to book an appointment');
            navigate('/login');
            return;
        }

        if (!selectedSlot) {
            toast.error('Please select a time slot');
            return;
        }

        setIsBooking(true);
        try {
            await api.post('/appointments', {
                doctorId: doctor._id,
                date: selectedSlot.date,
                time: selectedSlot.time
            });
            toast.success('Appointment booked successfully!');
            navigate('/dashboard');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to book appointment');
        } finally {
            setIsBooking(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!doctor) {
        return <div className="text-center py-20">Doctor not found</div>;
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                <div className="bg-blue-600 px-6 py-8 md:p-10 flex flex-col md:flex-row items-center md:items-start gap-6 text-white min-h-[200px]">
                    {doctor.image ? (
                        <img src={doctor.image.startsWith('/') ? `${SERVER_URL}${doctor.image}` : doctor.image} alt={doctor.name} className="w-32 h-32 rounded-full object-cover shadow-lg border-4 border-blue-200 bg-white" />
                    ) : (
                        <div className="w-32 h-32 bg-white text-blue-600 rounded-full flex items-center justify-center text-5xl font-bold shadow-lg border-4 border-blue-200">
                            {doctor.name.charAt(0)}
                        </div>
                    )}
                    <div className="text-center md:text-left pt-2 md:pt-4">
                        <h1 className="text-3xl font-bold">{doctor.name}</h1>
                        <p className="text-blue-100 text-xl font-medium mt-1">{doctor.specialization}</p>
                    </div>
                </div>

                <div className="p-6 md:p-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                                <DollarSign className="text-blue-600" /> Consultation Fee
                            </h3>
                            <p className="text-3xl font-bold text-gray-900">${doctor.fee}</p>
                            <p className="text-sm text-gray-500 mt-1">Payable at the hospital</p>
                        </div>
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                             <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2 mb-4">
                                <UserCheck className="text-blue-600" /> Availability
                            </h3>
                            <p className="text-xl font-medium text-gray-900">{doctor.availableSlots.length} Slots Open</p>
                            <p className="text-sm text-gray-500 mt-1">Book yours below</p>
                        </div>
                    </div>

                    {!user ? (
                        <div className="bg-blue-50 border border-blue-200 rounded-xl p-8 text-center mt-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to book an appointment?</h2>
                            <p className="text-gray-600 mb-6">Please log in to your patient account to view available slots and confirm your booking.</p>
                            <button
                                onClick={() => navigate('/login')}
                                className="inline-flex justify-center py-3 px-8 border border-transparent shadow-sm text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                            >
                                Login to Book
                            </button>
                        </div>
                    ) : (
                        <>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2 mt-8 border-t pt-8">
                                <Calendar className="text-blue-600" /> Select an Appointment Slot
                            </h2>

                            {doctor.availableSlots.length === 0 ? (
                                <div className="bg-orange-50 border-l-4 border-orange-400 p-4 mb-8">
                                    <p className="text-orange-700">Currently no available slots for this doctor.</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
                                    {doctor.availableSlots.map((slot, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedSlot(slot)}
                                            className={`p-4 rounded-xl border-2 text-center transition-all ${
                                                selectedSlot === slot
                                                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-md ring-1 ring-blue-600'
                                                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                                            }`}
                                        >
                                            <div className="font-semibold">{slot.date}</div>
                                            <div className="text-sm mt-1 flex items-center justify-center gap-1">
                                                <Clock size={14} /> {slot.time}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="border-t pt-8 mt-4">
                                <button
                                    onClick={handleBookAppointment}
                                    disabled={!selectedSlot || isBooking || doctor.availableSlots.length === 0}
                                    className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:shadow-none transition-all"
                                >
                                    {isBooking ? 'Processing...' : 'Confirm Appointment'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;
