import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../reducers/favoriteSlice';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer
  }
});