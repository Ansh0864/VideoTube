// frontend-youtube/src/pages/RegisterPage.jsx
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../features/user/userSlice';

const RegisterPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        username: '',
        password: '',
        avatar: null,
        coverImage: null,
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { status, error } = useSelector((state) => state.user);
    const theme = useSelector((state) => state.theme.theme);
    const isLoading = status === 'loading';
    const isError = status === 'failed';

    const handleChange = (e) => {
        const { id, value, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: files ? files[0] : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const apiFormData = new FormData();
        apiFormData.append('fullName', formData.fullName);
        apiFormData.append('email', formData.email);
        apiFormData.append('username', formData.username);
        apiFormData.append('password', formData.password);
        
        if (formData.avatar) {
            apiFormData.append('avatar', formData.avatar);
        }
        if (formData.coverImage) {
            apiFormData.append('coverImage', formData.coverImage);
        }
        
        dispatch(registerUser(apiFormData)).then((result) => {
            if (result.meta.requestStatus === 'fulfilled') {
                alert("Registration successful! Please log in.");
                navigate('/login');
            }
        });
    };

    const inputClasses = theme === 'dark' ? 
        "w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500" :
        "w-full px-3 py-2 mt-1 text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500";
    
    const containerClasses = theme === 'dark' ? 'bg-gray-800 shadow-2xl' : 'bg-white shadow-lg';
    const textClasses = theme === 'dark' ? 'text-white' : 'text-gray-900';

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <div className={`w-full max-w-lg p-8 space-y-6 rounded-lg ${containerClasses}`}>
                <h2 className={`text-3xl font-bold text-center ${textClasses}`}>Sign Up</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Error Display */}
                    {isError && (
                        <div className="p-3 text-sm text-red-100 bg-red-600 rounded">
                            {error}
                        </div>
                    )}

                    {/* Text Inputs */}
                    {['fullName', 'username', 'email', 'password'].map((field) => (
                        <div key={field}>
                            <label htmlFor={field} className="block text-sm font-medium text-gray-300 capitalize">
                                {field.replace(/([A-Z])/g, ' $1').trim()}
                            </label>
                            <input
                                type={field === 'password' ? 'password' : 'text'}
                                id={field}
                                value={formData[field]}
                                onChange={handleChange}
                                className={inputClasses}
                                required
                            />
                        </div>
                    ))}
                    
                    {/* File Inputs */}
                    <div className="flex space-x-4">
                        <div className="flex-1">
                            <label htmlFor="avatar" className="block text-sm font-medium text-gray-300">
                                Avatar (Required)
                            </label>
                            <input
                                type="file"
                                id="avatar"
                                onChange={handleChange}
                                accept="image/*"
                                className="w-full mt-1 text-white text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-600 file:text-white hover:file:bg-red-700"
                                required
                            />
                        </div>
                        <div className="flex-1">
                            <label htmlFor="coverImage" className="block text-sm font-medium text-gray-300">
                                Cover Image (Optional)
                            </label>
                            <input
                                type="file"
                                id="coverImage"
                                onChange={handleChange}
                                accept="image/*"
                                className="w-full mt-1 text-white text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-600 file:text-white hover:file:bg-gray-700"
                            />
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                            isLoading ? 'bg-red-700 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
                        }`}
                    >
                        {isLoading ? 'Registering...' : 'Sign Up'}
                    </button>
                </form>

                <p className="text-sm text-center text-gray-400">
                    Already have an account? <Link to="/login" className="font-medium text-red-500 hover:text-red-400">Sign In</Link>
                </p>
            </div>
        </div>
    );
};

export default RegisterPage;