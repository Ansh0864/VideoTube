// src/components/VideoCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const VideoCard = ({ video }) => {
    const theme = useSelector((state) => state.theme.theme);
    const [isHovered, setIsHovered] = useState(false);
    const [isLiked, setIsLiked] = useState(false); // Mock state for like/dislike
    const [isWatchLater, setIsWatchLater] = useState(false); // Mock state for watch later

    const formatDuration = (seconds) => {
        if (!seconds) return '0:00';
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        const parts = [];
        if (hours > 0) parts.push(hours);
        parts.push(String(minutes).padStart(1, '0'));
        parts.push(String(remainingSeconds).padStart(2, '0'));

        return parts.join(':');
    };

    if (!video || !video.owner) return null;

    const handleWatchLater = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsWatchLater(prev => !prev);
        // Dispatch action to save video to Watch Later list here
        console.log(`Toggling Watch Later for ${video.title}`);
    };

    const handleLike = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsLiked(prev => !prev);
        // Dispatch action to toggle like here
        console.log(`Toggling Like for ${video.title}`);
    };

    const textPrimary = theme === 'dark' ? 'text-white' : 'text-gray-900';
    const textSecondary = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    const textTertiary = theme === 'dark' ? 'text-gray-500' : 'text-gray-500';

    return (
        <div 
            className="block w-full cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link to={`/watch/${video._id}`} className="block w-full">
                <div className="relative w-full aspect-video group">
                    <img 
                        src={video.thumbnail} 
                        alt={video.title} 
                        className="w-full h-full object-cover rounded-xl transition duration-300 group-hover:rounded-none" 
                    />
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded-md">
                        {formatDuration(video.duration)}
                    </span>

                    {/* Hover Icons (Watch Later / Add to Queue Placeholder) */}
                    <div className={`absolute top-2 right-2 space-y-1 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                        <button 
                            onClick={handleWatchLater}
                            className={`p-1 rounded bg-black/70 text-white hover:bg-black/90 ${isWatchLater ? 'text-red-500' : ''}`}
                            title={isWatchLater ? "Remove from Watch Later" : "Watch Later"}
                        >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8H6a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0v-3z"></path></svg>
                        </button>
                    </div>

                </div>
            </Link>
            
            {/* Metadata Block */}
            <div className="flex mt-3 space-x-3">
                {/* Avatar */}
                <Link to={`/channel/${video.owner.username}`} className="flex-shrink-0">
                    <img 
                        src={video.owner.avatar || 'default-avatar.png'} 
                        alt={video.owner.username} 
                        className="w-8 h-8 rounded-full object-cover mt-1" 
                    />
                </Link>
                
                {/* Video Info (Title, Channel, Views) */}
                <div>
                    {/* Title */}
                    <h3 className={`text-base font-medium ${textPrimary} line-clamp-2`}>
                        {video.title}
                    </h3>
                    {/* Channel Name (Link) */}
                    <Link to={`/channel/${video.owner.username}`} className={`text-sm ${textSecondary} mt-1 hover:text-red-500`}>
                        {video.owner.fullName || video.owner.username || 'Unknown Channel'}
                    </Link>
                    {/* Views and Date */}
                    <p className={`text-sm ${textTertiary}`}>
                        {video.views.toLocaleString()} views • {new Date(video.createdAt).toLocaleDateString()}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VideoCard;