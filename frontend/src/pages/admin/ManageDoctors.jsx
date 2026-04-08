import { useState, useEffect } from 'react';
import api, { SERVER_URL } from '../../services/api';
import toast from 'react-hot-toast';
import { Plus, Trash2, Edit, X } from 'lucide-react';

const ManageDoctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    
    // Form state
    const [currentId, setCurrentId] = useState(null);
    const [name, setName] = useState('');
    const [specialization, setSpecialization] = useState('');
    const [fee, setFee] = useState('');
    const [image, setImage] = useState(null);
    const [existingImage, setExistingImage] = useState('');
    
    const [slots, setSlots] = useState([]);
    const [slotDate, setSlotDate] = useState('');
    const [slotTime, setSlotTime] = useState('');

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const { data } = await api.get('/doctors');
            setDoctors(data);
        } catch (error) {
            toast.error('Failed to fetch doctors');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddSlot = () => {
        if (!slotDate || !slotTime) {
            toast.error('Please select both date and time for the slot');
            return;
        }
        setSlots([...slots, { date: slotDate, time: slotTime }]);
        setSlotDate('');
        setSlotTime('');
    };

    const handleRemoveSlot = (index) => {
        setSlots(slots.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('specialization', specialization);
            formData.append('fee', fee);
            formData.append('availableSlots', JSON.stringify(slots));
            
            if (image) {
                formData.append('image', image);
            }

            if (isEditing) {
                await api.put(`/doctors/${currentId}`, formData);
                toast.success('Doctor updated');
            } else {
                await api.post('/doctors', formData);
                toast.success('Doctor added');
            }
            resetForm();
            fetchDoctors();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Action failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this doctor?')) {
            try {
                await api.delete(`/doctors/${id}`);
                setDoctors(doctors.filter(d => d._id !== id));
                toast.success('Doctor deleted');
            } catch (error) {
                toast.error('Failed to delete doctor');
            }
        }
    };

    const handleEdit = (doctor) => {
        setIsEditing(true);
        setCurrentId(doctor._id);
        setName(doctor.name);
        setSpecialization(doctor.specialization);
        setFee(doctor.fee);
        setImage(null);
        setExistingImage(doctor.image || '');
        setSlots(doctor.availableSlots || []);
    };

    const resetForm = () => {
        setIsEditing(false);
        setCurrentId(null);
        setName('');
        setSpecialization('');
        setFee('');
        setImage(null);
        setExistingImage('');
        setSlots([]);
        setSlotDate('');
        setSlotTime('');
    };

    if (isLoading) return <div className="p-10 text-center">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Manage Doctors</h1>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-10">
                <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit Doctor' : 'Add New Doctor'}</h2>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input type="text" required value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Specialization</label>
                        <input type="text" required value={specialization} onChange={e => setSpecialization(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Fee ($)</label>
                        <input type="number" required value={fee} onChange={e => setFee(e.target.value)} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Photo Upload</label>
                        <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                        {existingImage && <p className="text-xs text-green-600 mt-1">Current File: {existingImage.split('/').pop()}</p>}
                    </div>
                    
                    <div className="col-span-1 md:col-span-2 border-t pt-4 mt-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Available Time Slots</label>
                        <div className="flex gap-2 items-end mb-4 bg-gray-50 p-4 rounded-md border border-gray-200">
                            <div className="w-2/5">
                                <label className="block text-xs text-gray-500 mb-1">Date</label>
                                <input type="date" value={slotDate} onChange={e => setSlotDate(e.target.value)} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                            </div>
                            <div className="w-2/5">
                                <label className="block text-xs text-gray-500 mb-1">Time</label>
                                <input type="time" value={slotTime} onChange={e => setSlotTime(e.target.value)} className="block w-full p-2 border border-gray-300 rounded-md shadow-sm" />
                            </div>
                            <div className="w-1/5">
                                <button type="button" onClick={handleAddSlot} className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 flex justify-center items-center gap-1 shadow-sm font-medium">
                                    <Plus size={16}/> Add Slot
                                </button>
                            </div>
                        </div>
                        
                        {slots.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {slots.map((slot, idx) => (
                                    <div key={idx} className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm flex items-center gap-2 border border-indigo-200 shadow-sm">
                                        <span>{slot.date} @ {slot.time}</span>
                                        <button type="button" onClick={() => handleRemoveSlot(idx)} className="text-indigo-400 hover:text-red-500 transition-colors">
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                        {slots.length === 0 && (
                            <p className="text-sm text-gray-500 mb-4 italic">No slots added yet.</p>
                        )}
                    </div>
                    
                    <div className="col-span-full flex gap-4 mt-4 pt-4 border-t">
                        <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 flex items-center gap-2 shadow-sm font-medium text-lg">
                            {isEditing ? <Edit size={18}/> : <Plus size={18}/>} {isEditing ? 'Save Changes' : 'Create Doctor Profile'}
                        </button>
                        {isEditing && (
                            <button type="button" onClick={resetForm} className="bg-gray-100 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-200 font-medium">Cancel Edit</button>
                        )}
                    </div>
                </form>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Doctor</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Specialization</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Slots</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {doctors.map((doctor) => (
                            <tr key={doctor._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900 flex items-center gap-3">
                                    {doctor.image && <img src={doctor.image.startsWith('/') ? `${SERVER_URL}${doctor.image}` : doctor.image} alt={doctor.name} className="w-10 h-10 rounded-full object-cover border border-gray-200" />}
                                    {doctor.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{doctor.specialization}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{doctor.availableSlots?.length || 0} slots</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => handleEdit(doctor)} className="text-blue-600 hover:text-blue-900 mr-4 transition-colors"><Edit size={18}/></button>
                                    <button onClick={() => handleDelete(doctor._id)} className="text-red-600 hover:text-red-900 transition-colors"><Trash2 size={18}/></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageDoctors;
