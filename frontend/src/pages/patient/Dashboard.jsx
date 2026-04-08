import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Calendar, Clock, MapPin, XCircle } from 'lucide-react';

const Dashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const { data } = await api.get('/appointments');
                setAppointments(data);
            } catch (error) {
                toast.error('Failed to load appointments');
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    const handleCancel = async (id) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            try {
                await api.put(`/appointments/${id}`, { status: 'Cancelled' });
                setAppointments(appointments.map(app => 
                    app._id === id ? { ...app, status: 'Cancelled' } : app
                ));
                toast.success('Appointment cancelled successfully');
            } catch (error) {
                toast.error(error.response?.data?.message || 'Failed to cancel appointment');
            }
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                 <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">My Channels</h1>
            
            {appointments.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10 text-center">
                    <p className="text-gray-500 text-lg">You have no booked appointments yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {appointments.map((appointment) => (
                        <div key={appointment._id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{appointment.doctorId?.name || 'Doctor removed'}</h3>
                                        <p className="text-blue-600 font-medium">{appointment.doctorId?.specialization || 'N/A'}</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                        appointment.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 
                                        appointment.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {appointment.status}
                                    </span>
                                </div>
                                
                                <div className="space-y-3 mt-6 text-sm text-gray-700">
                                    <div className="flex items-center gap-3">
                                        <Calendar className="text-gray-400" size={18} />
                                        <span className="font-medium text-gray-900">{appointment.date}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Clock className="text-gray-400" size={18} />
                                        <span className="font-medium text-gray-900">{appointment.time}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <MapPin className="text-gray-400" size={18} />
                                        <span>Hospital Main Branch</span>
                                    </div>
                                </div>
                            </div>
                            
                            {appointment.status !== 'Cancelled' && (
                                <div className="bg-gray-50 p-4 border-t border-gray-100">
                                    <button 
                                        onClick={() => handleCancel(appointment._id)}
                                        className="w-full flex items-center justify-center gap-2 text-red-600 hover:text-red-800 font-medium py-2 rounded-lg hover:bg-red-50 transition-colors"
                                    >
                                        <XCircle size={18} /> Cancel Appointment
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Dashboard;
