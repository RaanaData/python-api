import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface BalanceState {
  list: number;
  loading: boolean;
  error: string | null | undefined;
}

const initialState: BalanceState = {
  list: 0,
  loading: false,
  error: null,
};

export const fetchBalance = createAsyncThunk('balance/fetchBalance', async (user_id) => {
    const res = await fetch(`http://localhost:8000/balance/${user_id}`);

    if (!res.ok) {
        throw new Error('error')
    }

    return await res.json();
})

export const redeemBalance = createAsyncThunk('balance/redeemBalance', async (user_id) => {
    const res = await fetch(`http://localhost:8000/redeem/${user_id}`, {
        method: 'POST',
        headers: {
            "x-api-key": "ABCDEFG",
            "Content-Type": "application/json",
        }
    })

    if (!res.ok) {
        throw new Error('error')
    }

    return await res.json();
})

const balanceSlice = createSlice({
    name: 'balance',
    initialState: initialState,
    reducers: {},
    extraReducers: (build) => {
        build.addCase(fetchBalance.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(fetchBalance.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
                state.error = null;
            })
            .addCase(fetchBalance.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(redeemBalance.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(redeemBalance.fulfilled, (state) => {
                state.loading = false;
                state.list = 0;
                state.error = null;
            })
            .addCase(redeemBalance.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
    
    }
})

export default balanceSlice.reducer;