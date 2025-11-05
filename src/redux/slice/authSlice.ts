import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { IAccount } from '@/types/backend';

type User = IAccount['user'];

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    isLoading: true,
};

// Load user từ localStorage
export const loadUserFromStorage = createAsyncThunk(
    'auth/loadUserFromStorage',
    async () => {
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            try {
                const user = JSON.parse(savedUser);
                return user;
            } catch (error) {
                console.error('Error parsing saved user:', error);
                localStorage.removeItem('user');
            }
        }
        return null;
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loginSuccess: (state, action: PayloadAction<IAccount>) => {
            state.isAuthenticated = true;
            state.user = action.payload.user;
            state.isLoading = false;
            // Lưu user với đầy đủ thông tin role và permissions
            localStorage.setItem('user', JSON.stringify(action.payload.user));
            localStorage.setItem('access_token', action.payload.access);
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.isLoading = false;
            localStorage.removeItem('user');
            localStorage.removeItem('access_token');
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        // Thêm action để update user info
        updateUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            localStorage.setItem('user', JSON.stringify(action.payload));
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadUserFromStorage.fulfilled, (state, action) => {
                if (action.payload) {
                    state.user = action.payload;
                    state.isAuthenticated = true;
                }
                state.isLoading = false;
            })
            .addCase(loadUserFromStorage.rejected, (state) => {
                state.isLoading = false;
            });
    }
});

export const { loginSuccess, logout, setLoading, updateUser } = authSlice.actions;
export default authSlice.reducer;