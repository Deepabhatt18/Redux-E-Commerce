import { createSlice } from '@reduxjs/toolkit';

export const initialFilterState = {
  category: 'all',
  minPrice: 0,
  maxPrice: 1000,
};

const filterSlice = createSlice({
  name: 'filters',
  initialState: initialFilterState,
  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },
    setPriceRange: (state, action) => {
      state.minPrice = action.payload.min;
      state.maxPrice = action.payload.max;
    },
    resetFilters: (state) => {
      state.category = 'all';
      state.minPrice = 0;
      state.maxPrice = 1000;
    },
  },
});

export const { setCategory, setPriceRange, resetFilters } = filterSlice.actions;
export default filterSlice.reducer;