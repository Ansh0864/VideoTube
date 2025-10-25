// src/components/Sidebar.jsx
import React from 'react';
import SidebarItem from './SidebarItem';
import { useSelector } from 'react-redux';

// Icon SVG definitions for the Expanded Sidebar
const HomeIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>;
const ShortsIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15H9V7h2v10zm4 0h-2V7h2v10z"></path></svg>;
const ShoppingIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.08.23l.115.345a.998.998 0 00.603.585l1.636.818a1 1 0 00.957-.22L12 6.57l1.794 1.794a1 1 0 00.707.293h1.499l-.001.001c.216 0 .424-.078.588-.225l1.393-1.393a.999.999 0 000-1.414L15.414 3.5a1 1 0 00-1.414 0L12.586 5l-1.794-1.794a1 1 0 00-1.414 0L7.793 5.586 5.586 3.379A1 1 0 004.172 3.5L2.779 4.893a1 1 0 00-.001 1.414L4 7.234V18a2 2 0 002 2h8a2 2 0 002-2V7.234l1.221-1.221a1 1 0 000-1.414L18.414 3.5a1 1 0 00-1.414 0L15 5.586 13.586 4.172A1 1 0 0012.172 4L10 6.172 7.828 4A1 1 0 006.172 4L4 6.172 2.172 4A1 1 0 00.758 4.758L2.001 6.001V18a1 1 0 001 1h14a1 1 0 001-1V5a1 1 0 00-1-1h-2.172a1 1 0 00-.707.293L12 6.57l-1.794-1.794a1 1 0 00-1.414 0L8 6.57l-.293-.293a1 1 0 00-1.414 0L5 6.57l-1.794-1.794A1 1 0 002.758 5.758L4.172 7.172l1.04 1.04a1 1 0 001.414 0l1.04-1.04zM5 11a1 1 0 000 2h10a1 1 0 100-2H5z"></path></svg>;
const MusicIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-1 1v12a1 1 0 102 0V3a1 1 0 00-1-1zm5 1a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zM4 16a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>;
const LiveIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd"></path></svg>;
const GamingIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zm-5 8a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>;
const NewsIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zM8.707 9.293a1 1 0 00-1.414 1.414L9.586 12 7.293 14.293a1 1 0 001.414 1.414L12 13.414l2.293 2.293a1 1 0 001.414-1.414L13.414 12l2.293-2.293a1 1 0 00-1.414-1.414L12 10.586l-2.293-2.293a1 1 0 00-1.414 0z"></path></svg>;
const SportsIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V4a2 2 0 00-2-2H4zm3 8a3 3 0 11-6 0 3 3 0 016 0zm-1 3a1 1 0 100 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path></svg>;
const CoursesIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm2 10H8a1 1 0 010-2h2V6a1 1 0 10-2 0v4a1 1 0 011 1v1h1a1 1 0 100-2z"></path></svg>;
const FashionIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.707.293l-3 3a1 1 0 001.414 1.414L9 10.414V14a1 1 0 002 0v-3.586l1.293 1.293a1 1 0 001.414-1.414l-3-3A1 1 0 0010 7z" clipRule="evenodd"></path></svg>;
const PodcastsIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm1 4a1 1 0 100 2h2a1 1 0 100-2H9z" clipRule="evenodd"></path></svg>;
const HistoryIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"></path></svg>;
const YourVideosIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm14 2.5V14h3l-3 3-3-3h3V7.5z"></path></svg>;
const WatchLaterIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-8H6a1 1 0 110-2h4a1 1 0 011 1v4a1 1 0 11-2 0v-3z"></path></svg>;
const LikedVideosIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>;
const PlaylistsIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>;
const YouTubePremiumIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm2 13h-4a1 1 0 010-2h4a1 1 0 010 2zm-1-4V7a1 1 0 10-2 0v4h-1a1 1 0 000 2h3a1 1 0 100-2h-1z"></path></svg>;
const YouTubeStudioIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm3.707 10.707a1 1 0 01-1.414-1.414L12 9.586l-1.293 1.293a1 1 0 01-1.414-1.414L9.586 8 8.293 6.707a1 1 0 011.414-1.414L12 8.586l1.293-1.293a1 1 0 011.414 1.414L13.414 10l1.293 1.293a1 1 0 010 1.414z"></path></svg>;
const YouTubeMusicIcon = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M9 2a1 1 0 00-1 1v12a1 1 0 102 0V3a1 1 0 00-1-1zm5 1a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zM4 16a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path></svg>;
const SubscriptionsIcon2 = <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 00-8 8c0 2.923 1.398 5.672 3.865 7.42l-.234-.937A6 6 0 1110 4a6 6 0 016 6c0 1.944-.805 3.73-2.126 5H15a1 1 0 001-1v-4a1 1 0 00-1-1H5a1 1 0 00-1 1v4a1 1 0 001 1h3.365C8.802 18.328 10 17.51 10 17s-.802-1.328-2.365-2H5v-4h10v4h-5c-1.538 0-2.34-.73-2.365-2H5v-2h10v2h-2a1 1 0 00-1-1H5v-1a1 1 0 00-1-1h2a1 1 0 001-1V9a1 1 0 00-1-1H5V7h10v1H9a1 1 0 00-1 1v1a1 1 0 001 1h2a1 1 0 001-1V9a1 1 0 00-1-1H9V7h6V5H5v2h2a1 1 0 001 1v1a1 1 0 00-1 1v1a1 1 0 001 1h6a1 1 0 001-1V9a1 1 0 00-1-1H7a1 1 0 00-1 1v1a1 1 0 001 1h8a1 1 0 001-1V9a1 1 0 00-1-1H9V6a1 1 0 00-1-1H5V4a1 1 0 00-1-1h12a1 1 0 001-1V2H5z"></path></svg>;


const Sidebar = () => {
    const { isLoggedIn, currentUser } = useSelector((state) => state.user);
    const theme = useSelector((state) => state.theme.theme);

    const dividerColor = theme === 'dark' ? 'border-gray-700' : 'border-gray-200';
    const bgColor = theme === 'dark' ? 'bg-gray-900' : 'bg-white';
    const headingColor = theme === 'dark' ? 'text-gray-400' : 'text-gray-600';


    return (
        <div className={`fixed top-14 left-0 h-[calc(100vh-56px)] w-56 overflow-y-auto z-10 p-3 border-r ${bgColor} ${dividerColor} hidden lg:block`}>
            
            <div className="space-y-4">
                
                {/* 1. Explore Group */}
                <div className={`text-sm px-4 pt-1 ${headingColor}`}>Explore</div>
                <div className={`pb-3 border-b ${dividerColor}`}>
                    <SidebarItem icon={HomeIcon} text="Home" to="/" />
                    <SidebarItem icon={ShortsIcon} text="Shorts" to="/shorts" />
                    <SidebarItem icon={SubscriptionsIcon2} text="Subscriptions" to="/subscriptions" />
                    <SidebarItem icon={ShoppingIcon} text="Shopping" to="/shopping" />
                    <SidebarItem icon={MusicIcon} text="Music" to="/music" />
                    <SidebarItem icon={LiveIcon} text="Live" to="/live" />
                    <SidebarItem icon={GamingIcon} text="Gaming" to="/gaming" />
                    <SidebarItem icon={NewsIcon} text="News" to="/news" />
                    <SidebarItem icon={SportsIcon} text="Sport" to="/sports" />
                    <SidebarItem icon={CoursesIcon} text="Courses" to="/courses" />
                    <SidebarItem icon={FashionIcon} text="Fashion & beauty" to="/fashion" />
                    <SidebarItem icon={PodcastsIcon} text="Podcasts" to="/podcasts" />
                </div>

                {/* 2. Authenticated User Group (You) */}
                {isLoggedIn && (
                    <>
                        <div className={`text-sm px-4 pt-1 ${headingColor}`}>You</div>
                        <div className={`pb-3 border-b ${dividerColor}`}>
                            <SidebarItem icon={YourVideosIcon} text="Your videos" to={`/channel/${currentUser?.username}/videos`} />
                            {/* FIX: History, Watch Later, Liked Videos, Playlists links added */}
                            <SidebarItem icon={HistoryIcon} text="History" to="/history" />
                            <SidebarItem icon={WatchLaterIcon} text="Watch Later" to="/watch-later" />
                            <SidebarItem icon={LikedVideosIcon} text="Liked videos" to="/liked-videos" />
                            <SidebarItem icon={PlaylistsIcon} text="Playlists" to="/playlists" />
                        </div>
                    </>
                )}

                {/* 3. More from YouTube Group */}
                <div className={`text-sm px-4 pt-1 ${headingColor}`}>More from YouTube</div>
                <div className={`pb-3 border-b ${dividerColor}`}>
                    <SidebarItem icon={YouTubePremiumIcon} text="YouTube Premium" to="/premium" />
                    <SidebarItem icon={YouTubeStudioIcon} text="YouTube Studio" to="/studio" />
                    <SidebarItem icon={YouTubeMusicIcon} text="YouTube Music" to="/music" />
                </div>
                
                {/* 4. Subscriptions Group (Placeholder) */}
                <div className={`text-sm px-4 pt-1 ${headingColor}`}>Subscriptions</div>
                <div className="space-y-1">
                    <SidebarItem icon={<img src="https://i.ibb.co/6P1D8hY/vs-code.jpg" alt="BrightPath" className="w-6 h-6 rounded-full object-cover" />} text="BrightPath" to="#" />
                    <SidebarItem icon={<img src="https://i.ibb.co/TmgR93G/react-perf.jpg" alt="15 FOR TEEN" className="w-6 h-6 rounded-full object-cover" />} text="15 FOR TEEN" to="#" />
                    <SidebarItem icon={<img src="https://i.ibb.co/Z1f2W9L/js-async.jpg" alt="Engineering" className="w-6 h-6 rounded-full object-cover" />} text="Engineering & Wales" to="#" />
                </div>
            </div>
        </div>
    );
};

export default Sidebar;