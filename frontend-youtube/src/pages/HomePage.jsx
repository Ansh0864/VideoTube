// src/pages/HomePage.jsx
import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton'; 
import 'react-loading-skeleton/dist/skeleton.css'; 
import { fetchVideos, setSelectedCategory } from '../features/video/videoSlice';
import VideoCard from '../components/VideoCard';

const HomePage = () => {
    const dispatch = useDispatch();
    const { videos, status, error, selectedCategory } = useSelector((state) => state.video);
    const theme = useSelector((state) => state.theme.theme); 
    const categoryContainerRef = useRef(null);
    const isLoading = status === 'loading';

    useEffect(() => {
        // Dynamic filtering logic: if category is not 'All', send it as a parameter
        const params = selectedCategory !== 'All' ? { category: selectedCategory } : {};
        dispatch(fetchVideos(params));
    }, [dispatch, selectedCategory]); 

    const handleCategorySelect = (category) => {
        dispatch(setSelectedCategory(category));
    };

    const scrollCategories = (direction) => {
        if (categoryContainerRef.current) {
            const scrollAmount = direction === 'left' ? -200 : 200;
            categoryContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    let content;

    if (isLoading) {
        // Display loading skeletons
        content = (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-10 p-5">
                {Array(20).fill(0).map((_, index) => (
                    <div key={index}>
                        <Skeleton 
                            height={200} 
                            baseColor={theme === 'dark' ? '#374151' : '#E5E7EB'} 
                            highlightColor={theme === 'dark' ? '#4B5563' : '#F3F4F6'} 
                        />
                        <div className="flex mt-3 space-x-3">
                            <Skeleton circle width={32} height={32} containerClassName="flex-shrink-0" />
                            <div className="flex-1">
                                <Skeleton count={2} />
                                <Skeleton width="60%" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    } else if (status === 'succeeded') {
        if (videos.length === 0) {
            content = <div className="text-center text-xl text-gray-400 mt-10">No videos found.</div>;
        } else {
            content = (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-10 p-5">
                    {videos.map((video) => (
                        <VideoCard key={video._id} video={video} />
                    ))}
                </div>
            );
        }
    } else if (status === 'failed') {
        content = <div className="text-center text-xl text-red-500 mt-10">Error: {error}</div>;
    }
    
    // Categories matching the latest screenshot
    const categories = ['All', 'House Targaryen', 'Game of Thrones - Season 8', 'JavaScript', 'Australian Men\'s Cricket Team', 'Music', 'Web series', 'House Lannister', 'Cricket Batting Stroke', 'Gaming', 'News', 'Sport', 'Tutorials', 'Trending', 'For You', 'Live'];

    const pillBgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-gray-100';
    const pillBorderColor = theme === 'dark' ? 'border-gray-800' : 'border-gray-200';
    const scrollButtonBg = theme === 'dark' ? 'bg-gray-900/80 hover:bg-gray-800/90' : 'bg-gray-100/90 hover:bg-gray-200/90';

    return (
        <div className="w-full">
            {/* Sticky Category Bar Container (with Scroll Buttons) */}
            <div className='relative'>
                {/* Left Scroll Button */}
                <button 
                    onClick={() => scrollCategories('left')} 
                    className={`absolute left-0 top-0 h-full px-2 text-white z-20 hidden md:flex items-center rounded-r-md transition ${scrollButtonBg}`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                
                {/* Scrollable Category Pills */}
                <div 
                    ref={categoryContainerRef}
                    className={`sticky top-0 z-10 p-3 border-b whitespace-nowrap overflow-x-scroll scrollbar-hide ${pillBgColor} ${pillBorderColor}`}
                >
                    {categories.map((category) => (
                        <button 
                            key={category}
                            onClick={() => handleCategorySelect(category)} // Category filtering logic
                            className={`px-3 py-1 mr-3 rounded-lg text-sm transition ${
                                selectedCategory === category
                                    ? (theme === 'dark' ? 'bg-white text-gray-900 font-medium' : 'bg-gray-900 text-white font-medium')
                                    : (theme === 'dark' ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-gray-200 text-gray-900 hover:bg-gray-300')
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Right Scroll Button */}
                <button 
                    onClick={() => scrollCategories('right')} 
                    className={`absolute right-0 top-0 h-full px-2 text-white z-20 hidden md:flex items-center rounded-l-md transition ${scrollButtonBg}`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </button>
            </div>

            {/* Shorts Section */}
            <div className="p-5">
                <div className="flex items-center space-x-2 mb-4">
                    <span className="text-red-600 text-2xl font-extrabold">▶</span>
                    <h2 className={`text-xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Shorts</h2>
                </div>
                
                <div className="flex overflow-x-auto space-x-4 pb-4">
                    {/* Mock Shorts Data to match screenshot */}
                    {[
                        { title: "JOE ROOT REAL TALENT", views: "10K", avatar: "https://i.ibb.co/Xz9G381/channel-avatar-tech.jpg" },
                        { title: "Momos recipe | Momo Magic: Steamed to...", views: "3M", avatar: "https://i.ibb.co/X3s9w0f/channel-avatar-chef.jpg" },
                        { title: "Just a little more of these #shorts", views: "1.2M", avatar: "https://i.ibb.co/N7P1w3R/channel-avatar-gaming.jpg" },
                        { title: "Walking for a FREE midnight snack in India", views: "4.4K", avatar: "https://i.ibb.co/5c9QW01/next-js.jpg" },
                        { title: "ASMR Burger & Tart", views: "7.2M", avatar: "https://i.ibb.co/TmgR93G/react-perf.jpg" },
                    ].map((short, index) => (
                        <div key={index} className={`flex-shrink-0 w-60 h-80 rounded-lg overflow-hidden relative ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-200'}`}>
                            <img 
                                src={`https://picsum.photos/seed/shorts${index}/240/320`} 
                                alt={`Shorts Placeholder ${index + 1}`} 
                                className="w-full h-full object-cover" 
                            />
                            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                                <h3 className="text-sm font-medium text-white line-clamp-2 mb-2">
                                    {short.title}
                                </h3>
                                {/* Avatar and Views - Styled to match screenshot */}
                                <div className='flex items-center space-x-2'>
                                    <img src={short.avatar} alt="Avatar" className="w-6 h-6 rounded-full object-cover" />
                                    <p className="text-xs text-gray-400">
                                        {short.views} views
                                    </p>
                                </div>
                            </div>
                             <button className="absolute top-2 right-2 p-1 text-white opacity-80 hover:opacity-100">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zm0 8a2 2 0 110-4 2 2 0 010 4zm0 4a2 2 0 110-4 2 2 0 010 4z"></path></svg>
                            </button>
                        </div>
                    ))}
                </div>
                <div className={`h-0.5 w-full my-8 ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-300'}`}></div>
            </div>

            {/* Main Video Grid */}
            {content}
        </div>
    );
};

export default HomePage;