import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  places: [],
  visitedIds: [],
  loading: false,
  error: null
};

const placesSlice = createSlice({
  name: "places",
  initialState,
  reducers: {
    fetchPlacesStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchPlacesSuccess(state, action) {
      state.loading = false;
      state.places = action.payload;
    },
    fetchPlacesFailure(state, action) {
      state.loading = false;
      state.error = action.payload || "Failed to load data.";
    },
    toggleVisited(state, action) {
      const id = action.payload;
      if (state.visitedIds.includes(id)) {
        state.visitedIds = state.visitedIds.filter(v => v !== id);
      } else {
        state.visitedIds.push(id);
      }
    }
  }
});

export const {
  fetchPlacesStart,
  fetchPlacesSuccess,
  fetchPlacesFailure,
  toggleVisited
} = placesSlice.actions;

export default placesSlice.reducer;
