import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationsIcon from '@mui/icons-material/Notifications';

const Navbar = () => {
    const { user } = useAuth();

    return (
        <nav className="bg-white shadow-sm border-b border-[#b3b1b1] px-6 py-3 flex justify-between items-center sticky top-0 z-50">
            <Link to="/" className="text-2xl text-gray-900 tracking-tight">
                NextGenDev
            </Link>

            {user && (
                <button className="text-gray-500 hover:text-gray-900 relative">
                    <NotificationsIcon />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                        3
                    </span>
                </button>
            )}
        </nav>
    );
};

export default Navbar;