import { configureStore } from "@reduxjs/toolkit";
import bottleReducer from '../slices/bottleSlice';
import balanceReducer from '../slices/balanceSlice';

export type AppDispatch = typeof store.dispatch;
export const store = configureStore({
    reducer: {
        bottles: bottleReducer,
        balance: balanceReducer
    }
})