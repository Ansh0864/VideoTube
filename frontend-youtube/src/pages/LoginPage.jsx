// frontend-youtube/src/pages/LoginPage.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom'; 
import { loginUser } from '../features/user/userSlice';

const LoginPage = () => {
    const [loginIdentifier, setLoginIdentifier] = useState(''); 
    const [password, setPassword] = useState('');
    
    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const { status, error, isLoggedIn } = useSelector((state) => state.user);
    const theme = useSelector((state) => state.theme.theme);
    const isLoading = status === 'loading';

    useEffect(() => {
        if (isLoggedIn) {
            navigate('/');
        }
    }, [isLoggedIn, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const isEmail = loginIdentifier.includes('@');
        
        const credentials = {
            password,
            ...(isEmail ? { email: loginIdentifier } : { username: loginIdentifier }),
        };

        dispatch(loginUser(credentials));
    };

    const inputClasses = theme === 'dark' ? 
        "w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500" :
        "w-full px-3 py-2 mt-1 text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500";
    
    const containerClasses = theme === 'dark' ? 'bg-gray-800 shadow-2xl' : 'bg-white shadow-lg';
    const textClasses = theme === 'dark' ? 'text-white' : 'text-gray-900';

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <div className={`w-full max-w-md p-8 space-y-6 rounded-lg ${containerClasses}`}>
                <h2 className={`text-3xl font-bold text-center ${textClasses}`}>Sign In</h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Error Display */}
                    {error && (
                        <div className="p-3 text-sm text-red-100 bg-red-600 rounded">
                            {error}
                        </div>
                    )}

                    {/* Username or Email Input */}
                    <div>
                        <label 
                            htmlFor="loginIdentifier" 
                            className="block text-sm font-medium text-gray-300"
                        >
                            Username or Email
                        </label>
                        <input
                            type="text"
                            id="loginIdentifier"
                            value={loginIdentifier}
                            onChange={(e) => setLoginIdentifier(e.target.value)}
                            className={inputClasses}
                            required
                        />
                    </div>

                    {/* Password Input */}
                    <div>
                        <label 
                            htmlFor="password" 
                            className="block text-sm font-medium text-gray-300"
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputClasses}
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                            isLoading ? 'bg-red-700 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
                        }`}
                    >
                        {isLoading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

                <p className="text-sm text-center text-gray-400">
                    Don't have an account? <Link to="/register" className="font-medium text-red-500 hover:text-red-400">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;