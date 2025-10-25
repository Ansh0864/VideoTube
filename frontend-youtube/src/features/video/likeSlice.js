// src/features/video/likeSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Load initial state from LocalStorage
const initialState = {
    likedVideos: JSON.parse(localStorage.getItem('likedVideos')) || [],
};

export const likeSlice = createSlice({
    name: 'like',
    initialState,
    reducers: {
        toggleLike: (state, action) => {
            const videoId = action.payload;
            const index = state.likedVideos.indexOf(videoId);

            if (index >= 0) {
                state.likedVideos.splice(index, 1);
            } else {
                state.likedVideos.push(videoId);
            }
            localStorage.setItem('likedVideos', JSON.stringify(state.likedVideos));
        },
    }
});

export const { toggleLike } = likeSlice.actions;
export default likeSlice.reducer;