// src/components/SidebarItem.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const SidebarItem = ({ icon, text, to }) => {
    const theme = useSelector((state) => state.theme.theme);
    const hoverBg = theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-200';
    const activeBg = theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200';
    const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';

    return (
        <NavLink 
            to={to} 
            className={({ isActive }) => 
                `flex items-center px-4 py-2 rounded-lg transition duration-150 ${textColor} ${hoverBg} ${
                    isActive ? activeBg + ' font-bold' : 'font-medium'
                }`
            }
        >
            <span className="w-6 h-6 mr-6 flex justify-center items-center text-red-500">
                {icon}
            </span>
            <span className="text-sm">
                {text}
            </span>
        </NavLink>
    );
};

export default SidebarItem;