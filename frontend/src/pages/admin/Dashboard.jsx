import { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import { Users, Stethoscope, CalendarCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        doctors: 0,
        patients: 0,
        appointments: 0
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [doctorsRes, usersRes, appRes] = await Promise.all([
                    api.get('/doctors'),
                    api.get('/users'),
                    api.get('/appointments')
                ]);

                const patientsCount = usersRes.data.filter(u => u.role === 'patient').length;

                setStats({
                    doctors: doctorsRes.data.length,
                    patients: patientsCount,
                    appointments: appRes.data.length
                });
            } catch (error) {
                toast.error('Failed to load dashboard statistics');
            } finally {
                setIsLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                    <TrendingUp className="text-blue-600" /> Admin Dashboard
                </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white rounded-xl shadow-sm border border-l-4 border-l-blue-500 p-6 flex items-center">
                    <div className="bg-blue-100 p-4 rounded-full mr-4">
                        <Stethoscope className="h-8 w-8 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Doctors</p>
                        <p className="text-3xl font-bold text-gray-900">{stats.doctors}</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-l-4 border-l-green-500 p-6 flex items-center">
                    <div className="bg-green-100 p-4 rounded-full mr-4">
                        <Users className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Registered Patients</p>
                        <p className="text-3xl font-bold text-gray-900">{stats.patients}</p>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-l-4 border-l-purple-500 p-6 flex items-center">
                    <div className="bg-purple-100 p-4 rounded-full mr-4">
                        <CalendarCheck className="h-8 w-8 text-purple-600" />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Appointments</p>
                        <p className="text-3xl font-bold text-gray-900">{stats.appointments}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link to="/admin/manage-doctors" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all flex flex-col items-center justify-center text-center gap-3">
                    <Stethoscope className="h-10 w-10 text-gray-700" />
                    <h3 className="text-lg font-semibold text-gray-900">Manage Doctors</h3>
                    <p className="text-sm text-gray-500">Add, edit, remove doctors and update their availability schedules.</p>
                </Link>

                <Link to="/admin/manage-appointments" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-purple-300 transition-all flex flex-col items-center justify-center text-center gap-3">
                    <CalendarCheck className="h-10 w-10 text-gray-700" />
                    <h3 className="text-lg font-semibold text-gray-900">Manage Appointments</h3>
                    <p className="text-sm text-gray-500">Review patient bookings, approve, reject or cancel them.</p>
                </Link>

                <Link to="/admin/manage-patients" className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-green-300 transition-all flex flex-col items-center justify-center text-center gap-3">
                    <Users className="h-10 w-10 text-gray-700" />
                    <h3 className="text-lg font-semibold text-gray-900">Patient Directory</h3>
                    <p className="text-sm text-gray-500">View list of all registered patients in the system.</p>
                </Link>
            </div>
        </div>
    );
};

export default AdminDashboard;
