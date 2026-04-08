import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Stethoscope, LogOut, User, LayoutDashboard, NotebookTabs } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <NavLink to="/" className="flex items-center gap-2">
                            <Stethoscope className="h-8 w-8 text-blue-600" />
                            <span className="text-xl font-bold text-gray-800">E-Channel</span>
                        </NavLink>
                    </div>

                    <div className="flex items-center space-x-4">
                        {user ? (
                            <>
                                {user.role === 'admin' ? (
                                    <>
                                        <NavLink to="/admin" className={({ isActive }) => `flex items-center gap-1 ${isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}`}><LayoutDashboard size={18}/> Dashboard</NavLink>
                                    </>
                                ) : (
                                    <>
                                        <NavLink to="/doctors" className={({ isActive }) => `flex items-center gap-1 ${isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}`}>Doctors</NavLink>
                                        <NavLink to="/dashboard" className={({ isActive }) => `flex items-center gap-1 ${isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}`}><NotebookTabs size={18}/> My Channels</NavLink>
                                        <NavLink to="/profile" className={({ isActive }) => `flex items-center gap-1 ${isActive ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"}`}><User size={18}/> Profile</NavLink>
                                    </>
                                )}
                                <button onClick={handleLogout} className="flex items-center gap-1 text-red-500 hover:text-red-700 ml-4">
                                    <LogOut size={18} /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <NavLink to="/doctors" className="text-gray-600 hover:text-blue-600">Doctors</NavLink>
                                <NavLink to="/login" className="px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-md transition-colors">Login</NavLink>
                                <NavLink to="/register" className="px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 rounded-md transition-colors shadow-sm">Register</NavLink>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
