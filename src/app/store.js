import { configureStore } from '@reduxjs/toolkit'
import changeResultReducer from '../features/changeResult/changeResult'
export const store = configureStore({
  reducer: {
    changeResult: changeResultReducer,
  },
})