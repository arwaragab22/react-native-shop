import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthUser, loadingState } from '../Types';
import { loginuser, registerUser, updateUserProfile } from './authThunk';


interface Authstate {
    user: AuthUser | null,
    loading: loadingState,
    isAuthenticated: boolean,
    error: string | null,
    authInitialized: boolean
}

const initialState: Authstate = {
    user: null,
    loading: 'idle',
    isAuthenticated: false,
    error: null,
    authInitialized: false

};

const Authslice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setuser: (state, action: PayloadAction<AuthUser | null>) => {
            const incoming = action.payload;
            const next = incoming
                ? {
                    ...incoming,
                    displayName: incoming.displayName
                        || (state.user?.uid === incoming.uid ? state.user.displayName : incoming.displayName),
                }
                : null;
            state.user = next;
            state.isAuthenticated = next != null;
            state.authInitialized = true;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(registerUser.fulfilled, (state, action) => {
            state.user = action.payload ?? null;
            state.loading = 'succeeded';
            state.error = null;
            state.isAuthenticated = true;

        }).addCase(registerUser.rejected, (state, action) => {
            state.loading = 'failed';
            state.error = action.error.message ?? null;
            console.error('User registration failed:', action.error);
        }).addCase(registerUser.pending, (state) => {
            state.loading = 'pending';
        }).addCase(loginuser.pending, (state) => {
            state.loading = 'pending';
            state.error = null;
        })
            .addCase(loginuser.fulfilled, (state, action) => {
                state.user = action.payload;
                state.loading = 'succeeded';
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(loginuser.rejected, (state, action) => {
                state.loading = 'failed';
                state.error = action.error.message ?? null;
            })
            .addCase(updateUserProfile.fulfilled, (state, action) => {
                if (!state.user) return;
                state.user.displayName = action.payload.displayName;
                state.user.email = action.payload.email;
            });



    },

})

export const authReducer = Authslice.reducer;
export const { setuser } = Authslice.actions

