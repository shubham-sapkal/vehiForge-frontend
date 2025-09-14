import { createSlice } from "@reduxjs/toolkit";

interface UserType {
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    role?: { roleName: string, permissionType: string }[];
}

interface AuthState {
    isAuthenticated: boolean;
    userInfo: UserType | null;
    authToken: string | null; 
}

const initialState: AuthState = {
    isAuthenticated: false,
    userInfo: null,
    authToken: null
}

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loadUserInfo(state, action) {
            state.isAuthenticated = true;
            state.userInfo = action.payload.userInfo;
            state.authToken = action.payload.authToken;
        },
        logoutUser(state) {
            state.isAuthenticated = false;
        }
    }
})

export const { loadUserInfo, logoutUser } = authSlice.actions;
export default authSlice.reducer;