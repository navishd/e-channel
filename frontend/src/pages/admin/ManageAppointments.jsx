import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Check, X, Clock } from 'lucide-react';

const ManageAppointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const { data } = await api.get('/appointments');
            setAppointments(data);
        } catch (error) {
            toast.error('Failed to fetch appointments');
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            await api.put(`/appointments/${id}`, { status: newStatus });
            setAppointments(appointments.map(app => app._id === id ? { ...app, status: newStatus } : app));
            toast.success(`Appointment ${newStatus.toLowerCase()}`);
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    if (isLoading) return <div className="p-10 text-center">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Appointments</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {appointments.map((appointment) => (
                            <tr key={appointment._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{appointment.patientId?.name || 'Unknown'}</div>
                                    <div className="text-sm text-gray-500">{appointment.patientId?.email}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">{appointment.doctorId?.name || 'Removed'}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm text-gray-900">{appointment.date}</div>
                                    <div className="text-sm text-gray-500">{appointment.time}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                        appointment.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 
                                        appointment.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>
                                        {appointment.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium flex justify-center gap-2">
                                    {appointment.status === 'Pending' && (
                                        <>
                                            <button onClick={() => handleUpdateStatus(appointment._id, 'Confirmed')} className="text-green-600 hover:bg-green-50 p-2 rounded-full" title="Confirm"><Check size={20}/></button>
                                            <button onClick={() => handleUpdateStatus(appointment._id, 'Cancelled')} className="text-red-600 hover:bg-red-50 p-2 rounded-full" title="Reject"><X size={20}/></button>
                                        </>
                                    )}
                                    {appointment.status === 'Confirmed' && (
                                        <button onClick={() => handleUpdateStatus(appointment._id, 'Cancelled')} className="text-red-600 hover:bg-red-50 p-2 rounded-full" title="Cancel"><X size={20}/></button>
                                    )}
                                     {appointment.status === 'Cancelled' && (
                                        <button onClick={() => handleUpdateStatus(appointment._id, 'Pending')} className="text-yellow-600 hover:bg-yellow-50 p-2 rounded-full" title="Mark Pending"><Clock size={20}/></button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageAppointments;
