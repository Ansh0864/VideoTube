// src/features/video/videoSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getAllVideos, publishVideo as publishVideoApi } from '../../api/videoService';

export const fetchVideos = createAsyncThunk(
    'video/fetchVideos',
    async (params = {}, { rejectWithValue }) => {
        try {
            // params will contain { category: '...' } when filtering
            const response = await getAllVideos(params);
            return response.data.data.docs; 
        } catch (error) {
            return rejectWithValue(error.response.data.message || 'Failed to fetch videos');
        }
    }
);

export const publishVideo = createAsyncThunk(
    'video/publishVideo',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await publishVideoApi(formData);
            return response.data.data;
        } catch (error) {
            return rejectWithValue(error.response.data.message || 'Failed to publish video');
        }
    }
);

const initialState = {
    videos: [],
    status: 'idle', 
    error: null,
    publishStatus: 'idle', 
    publishError: null,
    selectedCategory: 'All', // Initial category state
};

export const videoSlice = createSlice({
    name: 'video',
    initialState,
    reducers: {
        clearPublishStatus: (state) => {
            state.publishStatus = 'idle';
            state.publishError = null;
        },
        setSelectedCategory: (state, action) => { // Reducer to change active category
            state.selectedCategory = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Videos
            .addCase(fetchVideos.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchVideos.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.videos = action.payload; 
            })
            .addCase(fetchVideos.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload;
            })
            // Publish Video
            .addCase(publishVideo.pending, (state) => {
                state.publishStatus = 'loading';
                state.publishError = null;
            })
            .addCase(publishVideo.fulfilled, (state, action) => {
                state.publishStatus = 'succeeded';
                state.videos.unshift(action.payload);
            })
            .addCase(publishVideo.rejected, (state, action) => {
                state.publishStatus = 'failed';
                state.publishError = action.payload;
            });
    },
});

export const { clearPublishStatus, setSelectedCategory } = videoSlice.actions;
export default videoSlice.reducer;