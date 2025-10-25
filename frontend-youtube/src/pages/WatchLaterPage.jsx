// src/pages/WatchLaterPage.jsx
import React from 'react';
import { useSelector } from 'react-redux';

const WatchLaterPage = () => {
    const { isLoggedIn } = useSelector((state) => state.user);
    const theme = useSelector((state) => state.theme.theme);
    const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100';
    const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';

    return (
        <div className={`p-8 ${textColor} min-h-[calc(100vh-56px)] ${bgColor}`}>
            <h1 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-3">
                <span className="text-red-500 mr-3">⏱</span>Watch Later
            </h1>
            
            {!isLoggedIn ? (
                <div className="text-center py-10">
                    <p className="text-xl text-gray-400 mb-4">Sign in to save videos to your Watch Later list.</p>
                    <a href="/login" className="px-4 py-2 text-sm font-medium text-red-500 border border-red-500 rounded-full hover:bg-red-500/10 transition duration-150">
                        Sign In
                    </a>
                </div>
            ) : (
                <div className="space-y-4">
                    <p className="text-gray-400">
                        This section displays all videos saved via the ⏱ icon on the video cards.
                    </p>
                    {/* Mock Watch Later List */}
                    <div className="flex items-center space-x-4 bg-gray-800 p-3 rounded-lg">
                        <img src="https://picsum.photos/seed/watch1/160/90" alt="Video" className="w-40 h-24 object-cover rounded-md" />
                        <div>
                            <h3 className="text-lg font-semibold">Mock Video 1: Ready to Watch</h3>
                            <p className="text-gray-500 text-sm">Dev Bytes • 15 minutes</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4 bg-gray-800 p-3 rounded-lg">
                        <img src="https://picsum.photos/seed/watch2/160/90" alt="Video" className="w-40 h-24 object-cover rounded-md" />
                        <div>
                            <h3 className="text-lg font-semibold">Mock Video 2: Long Tutorial</h3>
                            <p className="text-gray-500 text-sm">Gaming Guru • 45 minutes</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WatchLaterPage;