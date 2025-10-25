// frontend-youtube/src/api/videoService.js (Updated)
import apiClient from './apiClient';

export const getAllVideos = (params) => {
    // Passes query, sortBy, sortType, etc., to the backend's getAllVideos controller
    return apiClient.get('/videos', { params });
};

export const publishVideo = (formData) => {
    // formData must be a FormData object containing videoFile, thumbnail, title, and description
    return apiClient.post('/videos', formData, {
        headers: {
            'Content-Type': 'multipart/form-data' // Required for file uploads
        }
    });
};