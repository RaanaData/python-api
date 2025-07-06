import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

interface Bottle {
    user_id: string;
    brand: string;
    type: string;
    deposit_value: number;
    barcode: string;
    timestamp: string;
}

interface BottleState {
  list: Bottle[];
  loading: boolean;
  error: string | null | undefined;
}

const initialState: BottleState = {
  list: [],
  loading: false,
  error: null,
};

export const fetchBottle = createAsyncThunk('bottle/fetchBottle', async () => {
    const res = await fetch('http://localhost:8000/bottles');
    if (!res.ok) {
        throw new Error("Failed to fetch bottles, please try again later...")
    }

    return await res.json();
})

export const addBottle = createAsyncThunk<Bottle, Bottle>('bottle/addBottle',async (newBottle, { rejectWithValue }) => {
      const res = await fetch('http://localhost:8000/bottles', {
        method: 'POST',
        headers: {
          "x-api-key": "ABCDEFG",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newBottle)
      });

      if (!res.ok) {
        const errorData = await res.json();
        return rejectWithValue(errorData.detail);
      }

      return await res.json();
  }
);

const bottleSlice = createSlice({
    name: 'bottles',
    initialState: initialState,
    reducers: {
        resetBottleState(state) {
        state.list = [];
        state.loading = false;
        state.error = null;
    }
    },
    extraReducers: (build) => {
        build.addCase(fetchBottle.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
            .addCase(fetchBottle.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
                state.error = null;
            })
            .addCase(fetchBottle.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addBottle.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addBottle.fulfilled, (state, action) => {
                state.loading = false;
                state.list.push(action.payload);
                state.error = null;
            })
            .addCase(addBottle.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message
        })
    }
})

export const { resetBottleState } = bottleSlice.actions;
export default bottleSlice.reducer;


