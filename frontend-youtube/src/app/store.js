// frontend-youtube/src/app/store.js
import { configureStore } from '@reduxjs/toolkit';
import videoReducer from '../features/video/videoSlice';
import userReducer from '../features/user/userSlice'; 
import themeReducer from '../features/ui/themeSlice'; 
import watchLaterReducer from '../features/video/watchLaterSlice'; // NEW
import likeReducer from '../features/video/likeSlice';             // NEW

export const store = configureStore({
  reducer: {
    video: videoReducer,
    user: userReducer, 
    theme: themeReducer, 
    watchLater: watchLaterReducer, // Added Watch Later slice
    like: likeReducer,             // Added Like slice
  },
});