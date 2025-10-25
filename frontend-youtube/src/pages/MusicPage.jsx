// src/pages/MusicPage.jsx
import React from 'react';
import { useSelector } from 'react-redux';

const MusicPage = () => {
    const theme = useSelector((state) => state.theme.theme);
    const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100';
    const cardColor = theme === 'dark' ? 'bg-gray-800' : 'bg-white';
    const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';

    return (
        <div className={`p-8 ${textColor} min-h-[calc(100vh-56px)] ${bgColor}`}>
            <h1 className="text-3xl font-bold mb-6 text-red-500 border-b border-gray-700 pb-3">
                <span className={`${textColor} mr-2`}>▶</span> Music
            </h1>
            
            <div className="text-center py-10">
                <p className="text-xl text-gray-400 mb-4">
                    Welcome to the official Music section, featuring curated content.
                </p>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className={`${cardColor} p-6 rounded-xl shadow-lg`}>
                        <h3 className="text-xl font-semibold mb-2">Trending Charts</h3>
                        <p className="text-gray-500">Discover the most popular tracks right now.</p>
                    </div>
                    <div className={`${cardColor} p-6 rounded-xl shadow-lg`}>
                        <h3 className="text-xl font-semibold mb-2">New Releases</h3>
                        <p className="text-gray-500">Check out the latest music added to the platform.</p>
                    </div>
                    <div className={`${cardColor} p-6 rounded-xl shadow-lg`}>
                        <h3 className="text-xl font-semibold mb-2">Mood Playlists</h3>
                        <p className="text-gray-500">Curated music lists for every mood and genre.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MusicPage;