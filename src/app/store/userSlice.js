// redux/features/userSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  email: null,
  token: null,
  gitLinked: null,
  username: null,
  TokenExpiry: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      return { ...state, ...action.payload };
    },
    logout: (state) => {
      return { ...initialState };
    },
    setGitLinked: (state, action) => {
      state.gitLinked = action.payload;
    },
    setUsername: (state, action) => {
      state.username = action.payload;
    },
  },
});

export const { setUser, logout, setGitLinked, setUsername } = userSlice.actions;
export default userSlice.reducer;
