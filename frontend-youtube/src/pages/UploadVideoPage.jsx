// frontend-youtube/src/pages/UploadVideoPage.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Navigate } from 'react-router-dom';
import { publishVideo, clearPublishStatus } from '../features/video/videoSlice';

const UploadVideoPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    // Check if the user is logged in (Authentication logic placeholder)
    // You should integrate this check with your userSlice later
    const isLoggedIn = useSelector((state) => state.user.isLoggedIn); 
    
    const { publishStatus: status, publishError: error } = useSelector((state) => state.video);
    const isLoading = status === 'loading';

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        videoFile: null,
        thumbnail: null,
    });

    if (!isLoggedIn) {
        // Redirect to login page if not authenticated
        // This relies on your userSlice implementation for isLoggedIn
        return <Navigate to="/login" replace />; // FIX APPLIED: Uncommented for route protection
    }

    const handleChange = (e) => {
        const { id, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: files ? files[0] : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.title || !formData.description || !formData.videoFile || !formData.thumbnail) {
            alert("All fields and files are required.");
            return;
        }

        // Create FormData object for the API
        const apiFormData = new FormData();
        apiFormData.append('title', formData.title);
        apiFormData.append('description', formData.description);
        apiFormData.append('videoFile', formData.videoFile);
        apiFormData.append('thumbnail', formData.thumbnail);
        
        dispatch(publishVideo(apiFormData)).then((result) => {
            if (result.meta.requestStatus === 'fulfilled') {
                alert("Video published successfully!");
                dispatch(clearPublishStatus());
                navigate('/'); // Go back to homepage
            }
        });
    };

    return (
        <div className="flex flex-col items-center min-h-screen bg-gray-900 pt-20">
            <div className="w-full max-w-2xl p-8 space-y-6 bg-gray-800 rounded-lg shadow-2xl">
                <h2 className="text-3xl font-bold text-center text-white">Publish a New Video</h2>
                
                {/* Status and Error Messages */}
                {status === 'succeeded' && <div className="p-3 text-sm text-green-100 bg-green-600 rounded">Upload successful! Redirecting...</div>}
                {status === 'failed' && (
                    <div className="p-3 text-sm text-red-100 bg-red-600 rounded">
                        Error: {error}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Title Input */}
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-300">Title</label>
                        <input
                            type="text"
                            id="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md"
                            required
                        />
                    </div>

                    {/* Description Input */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-300">Description</label>
                        <textarea
                            id="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md"
                            required
                        />
                    </div>

                    {/* File Inputs */}
                    <div className="space-y-4">
                        {/* Video File Input */}
                        <div>
                            <label htmlFor="videoFile" className="block text-sm font-medium text-gray-300">Video File (.mp4, .mov, etc.)</label>
                            <input
                                type="file"
                                id="videoFile"
                                onChange={handleChange}
                                accept="video/*"
                                className="w-full mt-1 text-white text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-500 file:text-white hover:file:bg-red-600"
                                required
                            />
                        </div>

                        {/* Thumbnail File Input */}
                        <div>
                            <label htmlFor="thumbnail" className="block text-sm font-medium text-gray-300">Thumbnail Image (Required)</label>
                            <input
                                type="file"
                                id="thumbnail"
                                onChange={handleChange}
                                accept="image/*"
                                className="w-full mt-1 text-white text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-500 file:text-white hover:file:bg-red-600"
                                required
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-3 px-4 rounded-md shadow-sm text-lg font-medium text-white ${
                            isLoading ? 'bg-red-700 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
                        }`}
                    >
                        {isLoading ? 'Uploading...' : 'Publish Video'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UploadVideoPage;