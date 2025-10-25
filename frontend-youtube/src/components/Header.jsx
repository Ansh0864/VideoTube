// src/components/Header.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/user/userSlice';
import { toggleTheme } from '../features/ui/themeSlice'; 
import { logoutUser } from '../api/auth.service'; 

const Header = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isLoggedIn, currentUser } = useSelector((state) => state.user);
    const theme = useSelector((state) => state.theme.theme); 
    const [searchQuery, setSearchQuery] = useState(''); 
    const [isSearchFocused, setIsSearchFocused] = useState(false); 

    const handleLogout = async () => {
        try {
            await logoutUser();
            dispatch(logout());
            navigate('/login');
        } catch (error) {
            console.error("Logout failed on backend:", error);
            dispatch(logout());
            navigate('/login');
        }
    };
    
    const ThemeIcon = theme === 'dark' ? (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
    ) : (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9 9 0 008.354-5.646z"></path></svg>
    );

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`); // Navigate to search results page
            setIsSearchFocused(false); 
        }
    };

    const suggestions = ['react hooks tutorial', 'mongodb aggregate', 'express typescript', 'tailwind css grid']; // Mock Suggestions

    const inputBg = theme === 'dark' ? 'bg-gray-800' : 'bg-white';
    const inputBorder = theme === 'dark' ? 'border-gray-700' : 'border-gray-300';
    const textPrimary = theme === 'dark' ? 'text-white' : 'text-gray-900';
    const dropdownBg = theme === 'dark' ? 'bg-gray-900' : 'bg-white';
    const dropdownBorder = theme === 'dark' ? 'border-gray-700' : 'border-gray-200';


    return (
        <header className={`fixed top-0 left-0 right-0 z-20 h-14 shadow-xl border-b ${theme === 'dark' ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'}`}>
            <div className="flex items-center justify-between h-full px-4 sm:px-6 lg:px-6">
                
                {/* Logo and Navigation Arrows Section (Left Side) */}
                <div className="flex items-center space-x-4">
                    {/* Hamburger Menu */}
                    <button className={`p-2 rounded-full ${theme === 'dark' ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-200'}`}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                        </svg>
                    </button>
                    
                    {/* Back Arrow */}
                    <button onClick={() => navigate(-1)} className={`p-2 rounded-full hidden md:block ${theme === 'dark' ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-200'}`} title="Go Back">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                        </svg>
                    </button>

                    {/* Forward Arrow */}
                    <button onClick={() => navigate(1)} className={`p-2 rounded-full hidden md:block ${theme === 'dark' ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-200'}`} title="Go Forward">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                    </button>
                    
                    {/* Main Logo */}
                    <Link to="/" className="flex items-center space-x-1 text-2xl font-extrabold text-red-600">
                        <span className="text-red-600">▶</span>
                        <span className={theme === 'dark' ? 'text-white' : 'text-gray-900'}>VideoTube</span>
                    </Link>
                </div>

                {/* Search Bar Section (Center) */}
                <div className="hidden md:flex flex-grow max-w-2xl mx-16 justify-center relative">
                    <form onSubmit={handleSearchSubmit} className="w-full max-w-xl flex">
                        <input
                            type="search"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onFocus={() => setIsSearchFocused(true)}
                            onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                            className={`w-full px-4 py-2 border rounded-l-full focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 ${inputBg} ${textPrimary} ${inputBorder} placeholder-gray-500`}
                        />
                        <button type="submit" className={`px-5 border border-l-0 rounded-r-full transition duration-150 ${theme === 'dark' ? 'bg-gray-700 text-white border-gray-700 hover:bg-gray-600' : 'bg-gray-200 text-gray-900 border-gray-300 hover:bg-gray-300'}`}>
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                        </button>
                    </form>

                    {/* Search Suggestions Dropdown */}
                    {isSearchFocused && searchQuery.length > 0 && (
                        <div className={`absolute top-full left-0 mt-1 w-full max-w-xl rounded-lg shadow-xl py-2 z-40 border ${dropdownBg} ${dropdownBorder}`}>
                            {suggestions.filter(s => s.toLowerCase().includes(searchQuery.toLowerCase())).map((suggestion, index) => (
                                <div 
                                    key={index} 
                                    className={`px-4 py-2 text-sm cursor-pointer ${theme === 'dark' ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                                    onClick={() => {
                                        setSearchQuery(suggestion);
                                        navigate(`/search?q=${encodeURIComponent(suggestion)}`);
                                        setIsSearchFocused(false);
                                    }}
                                >
                                    <svg className="w-4 h-4 mr-3 inline-block align-text-top" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                    {suggestion}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Voice Search Placeholder */}
                    <button className={`p-2 ml-4 rounded-full transition duration-150 hidden lg:block ${theme === 'dark' ? 'text-white bg-gray-800 hover:bg-gray-700' : 'text-gray-900 bg-gray-200 hover:bg-gray-300'}`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7v-2m7-7h-2m-2-4l-3 3-3-3m7 0a7 7 0 100-14 7 7 0 000 14z"></path>
                        </svg>
                    </button>
                </div>

                {/* User Actions (Right Side) */}
                <div className="flex items-center space-x-3">
                    {/* Theme Toggle Button */}
                    <button 
                        onClick={() => dispatch(toggleTheme())} 
                        title="Toggle Theme" 
                        className={`p-2 rounded-full transition duration-150 ${theme === 'dark' ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-200'}`}
                    >
                        {ThemeIcon}
                    </button>

                    {isLoggedIn ? (
                        <>
                            {/* Create Button */}
                            <Link to="/upload" title="Upload Video" className={`p-2 rounded-full transition duration-150 ${theme === 'dark' ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-200'}`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m-4-8h8"></path>
                                </svg>
                            </Link>
                            
                            {/* Notification Icon */}
                            <button title="Notifications" className={`p-2 rounded-full transition duration-150 hidden sm:block ${theme === 'dark' ? 'text-white hover:bg-gray-800' : 'text-gray-900 hover:bg-gray-200'}`}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341A6.002 6.002 0 006 11v3.159c0 .538-.214 1.055-.595 1.405L4 17h5m6 0a3 3 0 11-6 0m6 0h-6"></path>
                                </svg>
                            </button>

                            {/* Avatar/Profile Menu with Dropdown */}
                            <div className="relative group">
                                <Link to={`/channel/${currentUser?.username}`} className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-xs text-white uppercase overflow-hidden ring-2 ring-transparent group-hover:ring-white transition">
                                    {currentUser?.avatar ? (
                                        <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                    ) : (
                                        currentUser?.username?.[0] || 'U'
                                    )}
                                </Link>
                                {/* Simple Dropdown Menu for Logout */}
                                <div className={`absolute right-0 mt-2 w-48 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto z-30 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white border border-gray-200'}`}>
                                    <button onClick={handleLogout} className={`w-full text-left px-4 py-2 text-sm flex items-center space-x-3 ${theme === 'dark' ? 'text-white hover:bg-gray-700' : 'text-gray-900 hover:bg-gray-100'}`}>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1m-6-8V6a2 2 0 012-2h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2v-3"></path></svg>
                                        <span>Logout</span>
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <Link to="/login" className="flex items-center space-x-1 px-3 py-1 text-sm font-medium text-red-500 border border-red-500 rounded-full hover:bg-red-500/10 transition duration-150">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                            </svg>
                            <span>Sign In</span>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;