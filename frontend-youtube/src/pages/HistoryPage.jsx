// src/pages/HistoryPage.jsx
import React from 'react';
import { useSelector } from 'react-redux';

const HistoryPage = () => {
    const { isLoggedIn } = useSelector((state) => state.user);
    const theme = useSelector((state) => state.theme.theme);
    const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100';
    const cardColor = theme === 'dark' ? 'bg-gray-800' : 'bg-white';
    const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';


    return (
        <div className={`p-8 ${textColor} min-h-[calc(100vh-56px)] ${bgColor}`}>
            <h1 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-3">Watch History</h1>
            
            {!isLoggedIn ? (
                <div className="text-center py-10">
                    <p className="text-xl text-gray-400 mb-4">Sign in to view your watch history.</p>
                    <a href="/login" className="px-4 py-2 text-sm font-medium text-red-500 border border-red-500 rounded-full hover:bg-red-500/10 transition duration-150">
                        Sign In
                    </a>
                </div>
            ) : (
                <div className="space-y-4">
                    {/* History is functional on the backend but mocked here */}
                    <p className="text-gray-400">
                        Your watch history items will appear here. The backend route (`/history`) is linked.
                    </p>
                    <div className={`${cardColor} p-4 rounded-lg shadow`}>
                        <h3 className="text-lg font-semibold">Mock History Item 1</h3>
                        <p className="text-gray-500 text-sm">Video watched on: Oct 24, 2025</p>
                    </div>
                    <div className={`${cardColor} p-4 rounded-lg shadow`}>
                        <h3 className="text-lg font-semibold">Mock History Item 2</h3>
                        <p className="text-gray-500 text-sm">Video watched on: Oct 23, 2025</p>
                    </div>
                    <button className="text-red-500 hover:text-red-400 mt-4">Clear All Watch History</button>
                </div>
            )}
        </div>
    );
};

export default HistoryPage;