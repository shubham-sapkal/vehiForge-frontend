import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    isAuthenticated: false,
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loadUserInfo(state) {
            state.isAuthenticated = true;
        },
        logoutUser(state) {
            state.isAuthenticated = false;
        }
    }
})

export const { loadUserInfo, logoutUser } = authSlice.actions;
export default authSlice.reducer;