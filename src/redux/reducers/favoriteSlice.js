import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [] // brani preferiti
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const track = action.payload;
      const exists = state.items.find(item => item.id === track.id);
      if (exists) {
        // rimuovi dai preferiti
        state.items = state.items.filter(item => item.id !== track.id);
      } else {
        // aggiungi ai preferiti
        state.items.push(track);
      }
    }
  }
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;