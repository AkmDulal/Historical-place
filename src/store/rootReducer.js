import { combineReducers } from "@reduxjs/toolkit";
import places from "../features/places/slice";

const rootReducer = combineReducers({
  places
});

export default rootReducer;
