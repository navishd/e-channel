import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api, { SERVER_URL } from '../../services/api';
import { Search } from 'lucide-react';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [search, setSearch] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await api.get(`/doctors?keyword=${search}`);
                setDoctors(data);
            } catch (error) {
                console.error(error);
            } finally {
                setIsLoading(false);
            }
        };

        // Debounce search slightly
        const timer = setTimeout(() => fetchDoctors(), 500);
        return () => clearTimeout(timer);
    }, [search]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Our Specialists</h1>

            <div className="relative mb-8 max-w-xl">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-shadow shadow-sm hover:shadow-md"
                    placeholder="Search by name or specialization..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : doctors.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-lg shadow-sm">
                    <p className="text-gray-500 text-lg">No doctors found matching your search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {doctors.map((doctor) => (
                        <div key={doctor._id} className="bg-white overflow-hidden shadow-md hover:shadow-xl transition-shadow rounded-2xl flex flex-col border border-gray-100">
                            <div className="p-6 flex-grow">
                                {doctor.image ? (
                                    <img src={doctor.image.startsWith('/') ? `${SERVER_URL}${doctor.image}` : doctor.image} alt={doctor.name} className="w-24 h-24 rounded-full object-cover shadow-sm mx-auto mb-4 border-2 border-white ring-2 ring-blue-100" />
                                ) : (
                                    <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 text-3xl font-bold shadow-sm border-2 border-white ring-2 ring-blue-100">
                                        {doctor.name.charAt(0)}
                                    </div>
                                )}
                                <h3 className="text-xl font-semibold text-gray-900 text-center mb-1">{doctor.name}</h3>
                                <p className="text-blue-600 font-medium text-center mb-4">{doctor.specialization}</p>
                                
                                <div className="space-y-2 mt-4 text-sm text-gray-600">
                                    <div className="flex justify-between border-b pb-2">
                                        <span>Consultation Fee:</span>
                                        <span className="font-semibold text-gray-900">${doctor.fee}</span>
                                    </div>
                                    <div className="flex justify-between pt-1">
                                        <span>Available Slots:</span>
                                        <span className="font-semibold text-green-600">{doctor.availableSlots.length}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
                                <Link
                                    to={`/doctors/${doctor._id}`}
                                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                                >
                                    View Details & Book
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Doctors;
