// src/App.jsx
import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux'; 
import Header from './components/Header';
import Sidebar from './components/Sidebar'; 
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage'; 
import UploadVideoPage from './pages/UploadVideoPage'; 
import HistoryPage from './pages/HistoryPage'; 
import MusicPage from './pages/MusicPage';     
import WatchPage from './pages/WatchPage'; 
import WatchLaterPage from './pages/WatchLaterPage'; 

// Placeholder pages for expanded sidebar functionality
const ShortsPage = () => <div className="p-8 pt-20 text-white">Shorts Page Content</div>;
const ShoppingPage = () => <div className="p-8 pt-20 text-white">Shopping Page Content</div>;
const LivePage = () => <div className="p-8 pt-20 text-white">Live Streaming Content</div>;
const GamingPage = () => <div className="p-8 pt-20 text-white">Gaming Hub Content</div>;
const NewsPage = () => <div className="p-8 pt-20 text-white">News Feed Content</div>;
const SportsPage = () => <div className="p-8 pt-20 text-white">Sport Highlights</div>;
const CoursesPage = () => <div className="p-8 pt-20 text-white">Learning Courses</div>;
const FashionPage = () => <div className="p-8 pt-20 text-white">Fashion & Beauty Content</div>;
const PodcastsPage = () => <div className="p-8 pt-20 text-white">Podcast Directory</div>;
const PremiumPage = () => <div className="p-8 pt-20 text-white">YouTube Premium Details</div>;
const StudioPage = () => <div className="p-8 pt-20 text-white">YouTube Studio Dashboard</div>;
const PlaylistsPage = () => <div className="p-8 pt-20 text-white">Playlists Management Page</div>; // Placeholder
const LikedVideosPage = () => <div className="p-8 pt-20 text-white">Liked Videos Page</div>; // Placeholder
const SubscriptionsPage = () => <div className="p-8 pt-20 text-white">Subscriptions Feed Page</div>; // Placeholder


function App() {
  const theme = useSelector((state) => state.theme.theme); 

  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
  }, [theme]);


  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'}`}>
        <Header />
        
        <div className="flex pt-14"> 
            <Sidebar /> 
            
            <main className="flex-1 overflow-y-auto lg:ml-56"> 
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/upload" element={<UploadVideoPage />} /> 
                    
                    {/* CORE VIDEO ROUTE */}
                    <Route path="/watch/:videoId" element={<WatchPage />} />

                    {/* CORE USER ROUTES */}
                    <Route path="/history" element={<HistoryPage />} />
                    <Route path="/watch-later" element={<WatchLaterPage />} />
                    <Route path="/liked-videos" element={<LikedVideosPage />} /> 
                    <Route path="/playlists" element={<PlaylistsPage />} />         
                    <Route path="/subscriptions" element={<SubscriptionsPage />} /> 
                    
                    {/* EXPLORE / MORE ROUTES */}
                    <Route path="/shorts" element={<ShortsPage />} />
                    <Route path="/shopping" element={<ShoppingPage />} />
                    <Route path="/music" element={<MusicPage />} />
                    <Route path="/live" element={<LivePage />} />
                    <Route path="/gaming" element={<GamingPage />} />
                    <Route path="/news" element={<NewsPage />} />
                    <Route path="/sports" element={<SportsPage />} />
                    <Route path="/courses" element={<CoursesPage />} />
                    <Route path="/fashion" element={<FashionPage />} />
                    <Route path="/podcasts" element={<PodcastsPage />} />
                    <Route path="/premium" element={<PremiumPage />} />
                    <Route path="/studio" element={<StudioPage />} />

                    <Route path="/channel/:username" element={<div className="p-5 pt-10">Channel Page for: {window.location.pathname.split('/')[2]}</div>} />
                </Routes>
            </main>
        </div>
    </div>
  );
}

export default App;