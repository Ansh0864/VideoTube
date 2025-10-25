// src/features/video/watchLaterSlice.js
import { createSlice } from '@reduxjs/toolkit';

// Load initial state from LocalStorage
const initialState = {
    watchLaterList: JSON.parse(localStorage.getItem('watchLaterList')) || [],
};

export const watchLaterSlice = createSlice({
    name: 'watchLater',
    initialState,
    reducers: {
        toggleWatchLater: (state, action) => {
            const videoId = action.payload;
            const index = state.watchLaterList.indexOf(videoId);

            if (index >= 0) {
                state.watchLaterList.splice(index, 1);
            } else {
                state.watchLaterList.push(videoId);
            }
            // Persist to LocalStorage
            localStorage.setItem('watchLaterList', JSON.stringify(state.watchLaterList));
        },
        clearWatchLater: (state) => {
            state.watchLaterList = [];
            localStorage.removeItem('watchLaterList');
        }
    }
});

export const { toggleWatchLater, clearWatchLater } = watchLaterSlice.actions;
export default watchLaterSlice.reducer;