// frontend-youtube/src/api/apiClient.js
import axios from 'axios';

// Assuming your Vite environment variable is set in .env.local: VITE_APP_API_URL=http://localhost:8000/api/v1
const API_URL = import.meta.env.VITE_APP_API_URL || 'http://localhost:8000/api/v1';

const apiClient = axios.create({
    baseURL: API_URL,
    // ESSENTIAL: This enables sending the HttpOnly cookies (accessToken, refreshToken)
    withCredentials: true, 
    headers: {
        'Content-Type': 'application/json'
    }
});

export default apiClient;