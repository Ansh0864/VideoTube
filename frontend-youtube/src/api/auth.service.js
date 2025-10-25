// frontend-youtube/src/api/auth.service.js
import apiClient from './apiClient';

export const loginUser = (data) => {
    return apiClient.post('/users/login', data); 
};

export const registerUser = (formData) => {
    return apiClient.post('/users/register', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
};

export const logoutUser = () => {
    // Calls the secured logout route to clear the HttpOnly cookies.
    return apiClient.post('/users/logout');
};