import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';
import filterReducer from './filterSlice';
import productReducer from './productSlice';
import favoritesReducer from './favoritesSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    filters: filterReducer,
    products: productReducer,
    favorites: favoritesReducer,
  },
});