import { createSlice } from "@reduxjs/toolkit";
import { act } from "@testing-library/react";
import blogList from "../../api/blogList";
const userSlice = createSlice({
  name: "user",
  initialState: {
   wallet: 0,
   services: [],
   isAuth: false,
  },
  reducers: {
    updateWallet(state, action) {
      state.wallet = action.payload;
    },
    updateUserService(state, action) {
      state.services = action.payload;
    },
    updateIsAuth(state,action){
      state.isAuth = action.payload
    },
    userLogout(state,action){
      state = {
        wallet: 0,
        services: [],
        isAuth: false,
       }
    }
  },
});

export const { updateWallet , updateIsAuth ,userLogout} = userSlice.actions;

export default userSlice.reducer;
