// src/pages/WatchPage.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ReactPlayer from 'react-player'; // CORRECT IMPORT PATH
import Skeleton from 'react-loading-skeleton';

const WatchPage = () => {
    const { videoId } = useParams();
    const theme = useSelector((state) => state.theme.theme);
    const mockVideo = useSelector((state) => state.video.videos.find(v => v._id === videoId));

    // Fallback data if video isn't found in mock Redux state
    const video = mockVideo || {
        _id: videoId,
        title: "Video Not Found in Mock Data - ID: " + videoId,
        description: "This is a placeholder description for the video player page. Full details and comments would be loaded here via API call.",
        videoFile: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Rickroll for placeholder
        owner: { username: "PlaceholderChannel", avatar: "default-avatar.png", fullName: "Video Not Found" },
        views: 0,
        likesCount: 1500,
        createdAt: new Date().toISOString()
    };
    
    // Placeholder recommended videos
    const recommendations = useSelector((state) => state.video.videos.filter(v => v._id !== videoId).slice(0, 5));

    const textPrimary = theme === 'dark' ? 'text-white' : 'text-gray-900';
    const textSecondary = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';
    const themeBg = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100';
    const border = theme === 'dark' ? 'border-gray-700' : 'border-gray-200';

    if (!video) {
        // Simple loading state if we were fetching real data
        return <div className={`p-8 ${themeBg}`}><Skeleton height={500} /></div>;
    }

    return (
        <div className={`flex flex-col lg:flex-row p-5 pt-0 ${themeBg}`}>
            {/* Left Column: Player, Info, Comments (Wider) */}
            <div className="lg:w-3/4 pr-0 lg:pr-6">
                {/* 1. Video Player */}
                <div className="aspect-video w-full mb-4 rounded-xl overflow-hidden">
                    <ReactPlayer 
                        url={video.videoFile} // URL handles the YouTube embed automatically
                        controls
                        playing={true}
                        width="100%"
                        height="100%"
                    />
                </div>

                {/* 2. Video Title */}
                <h1 className={`text-xl md:text-2xl font-bold mb-3 ${textPrimary}`}>{video.title}</h1>

                {/* 3. Channel Info & Actions */}
                <div className={`flex items-center justify-between pb-3 mb-4 border-b ${border}`}>
                    
                    {/* Channel Info */}
                    <div className="flex items-center space-x-3">
                        <img src={video.owner.avatar} alt="Channel" className="w-10 h-10 rounded-full object-cover" />
                        <div>
                            <h2 className={`font-semibold ${textPrimary} hover:text-red-500`}>{video.owner.fullName}</h2>
                            <p className={`text-sm ${textSecondary}`}>1.5M Subscribers</p> {/* Mock Sub Count */}
                        </div>
                        <button className="ml-4 px-4 py-2 text-sm font-medium bg-red-600 text-white rounded-full hover:bg-red-700 transition">
                            SUBSCRIBE
                        </button>
                    </div>

                    {/* Like/Dislike Buttons */}
                    <div className="flex space-x-2">
                        <button className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-full ${theme === 'dark' ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}>
                            <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8H6a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0v-3z" clipRule="evenodd"></path></svg>
                            <span>{video.likesCount.toLocaleString()}</span>
                        </button>
                        <button className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-full ${theme === 'dark' ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}>
                            <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 8H6a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0v-3z" clipRule="evenodd"></path></svg>
                            <span>DISLIKE</span>
                        </button>
                    </div>
                </div>

                {/* 4. Description Box */}
                <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                    <p className={`text-sm font-semibold mb-1 ${textPrimary}`}>
                        {video.views.toLocaleString()} views • {new Date(video.createdAt).toLocaleDateString()}
                    </p>
                    <p className={`text-sm ${textSecondary}`}>{video.description}</p>
                </div>

                {/* 5. Comments Section Placeholder */}
                <div className="mt-8">
                    <h3 className={`text-xl font-bold mb-4 ${textPrimary}`}>123 Comments</h3>
                    {/* Input Area Placeholder */}
                    <div className="flex space-x-3 mb-6">
                        <img src={video.owner.avatar} alt="User" className="w-10 h-10 rounded-full object-cover" />
                        <input type="text" placeholder="Add a comment..." className={`flex-1 px-3 py-2 border-b-2 focus:outline-none focus:border-red-500 ${theme === 'dark' ? 'bg-gray-900 text-white border-gray-700' : 'bg-gray-100 text-gray-900 border-gray-300'}`} />
                    </div>
                    {/* Mock Comments */}
                    {Array(3).fill(0).map((_, i) => (
                        <div key={i} className="flex space-x-3 mb-4">
                            <img src={`https://picsum.photos/seed/comment${i}/40/40`} alt="Commenter" className="w-8 h-8 rounded-full object-cover" />
                            <div>
                                <p className={`text-sm font-medium ${textPrimary}`}>User{i+1} <span className="text-gray-500 text-xs ml-2">2 days ago</span></p>
                                <p className={`text-sm ${textSecondary}`}>This is a mock comment. The comment system will feature nested replies, likes, and sorting soon!</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: Recommended Videos (Narrower) */}
            <div className="lg:w-1/4 mt-8 lg:mt-0 space-y-3">
                <h3 className={`text-lg font-bold mb-3 ${textPrimary}`}>Recommended</h3>
                {recommendations.map((rec) => (
                    <div key={rec._id} className="flex space-x-2 cursor-pointer hover:bg-gray-800/50 p-2 rounded-lg transition">
                        <div className="flex-shrink-0 w-2/5 aspect-video overflow-hidden rounded-md">
                            <img src={rec.thumbnail} alt={rec.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <h4 className={`text-sm font-semibold line-clamp-2 ${textPrimary}`}>{rec.title}</h4>
                            <p className={`text-xs ${textSecondary}`}>{rec.owner.fullName}</p>
                            <p className={`text-xs ${textSecondary}`}>{rec.views.toLocaleString()} views</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WatchPage;