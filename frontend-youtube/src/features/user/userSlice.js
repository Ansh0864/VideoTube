// frontend-youtube/src/features/user/userSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginUser as loginApi, registerUser as registerApi, logoutUser as logoutApi } from '../../api/auth.service';

// Thunk to handle asynchronous registration
export const registerUser = createAsyncThunk(
    'user/registerUser',
    async (formData, { rejectWithValue }) => {
        try {
            // formData is expected to be a FormData object
            const response = await registerApi(formData);
            // The backend returns the created user object
            return response.data.data; 
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Registration failed');
        }
    }
);

// Thunk to handle the asynchronous login process
export const loginUser = createAsyncThunk(
    'user/loginUser', 
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await loginApi(credentials);
            // Backend login response structure (controllers/user.controller.js):
            // { user: loggedInUser, accessToken, refreshToken }
            return response.data.data.user; // Only store the user object
        } catch (error) {
            // error.response.data.message comes from ApiError
            return rejectWithValue(error.response?.data?.message || 'Login failed');
        }
    }
);

const initialState = {
    currentUser: null,
    isLoggedIn: false, 
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
};

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        // Full logout reducer logic
        logout: (state) => {
            state.currentUser = null;
            state.isLoggedIn = false;
            state.status = 'idle';
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // --- Login Reducers ---
            .addCase(loginUser.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.isLoggedIn = true;
                state.currentUser = action.payload; // Store the user object
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.status = 'failed';
                state.isLoggedIn = false;
                state.currentUser = null;
                state.error = action.payload;
            })
            // --- Registration Reducers ---
            .addCase(registerUser.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.status = 'idle'; 
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.payload; 
            });
    },
});

export const { logout } = userSlice.actions;
export default userSlice.reducer;