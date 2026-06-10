import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const lat = 37.0;
const lon = -95.7;
const apiKey = "75262a4ce5134e888807777da946cae2";
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
// let cancelAxios = null;

const fetchWeather = createAsyncThunk("weather/fetchWeather", async () => {
  const response = await axios.get(apiUrl, {
    // cancelToken: new axios.CancelToken((cancel) => {
    //   cancelAxios = cancel;
  });

  const number = Math.round(response.data.main.temp - 273.15);
  const min = Math.round(response.data.main.temp_min - 273.15);
  const max = Math.round(response.data.main.temp_max - 273.15);
  const description = response.data.weather[0].description;
  const icon = response.data.weather[0].icon;

  return { number, min, max, description, icon };
});

const initialState = {
  changeResult: null,
  weatherData: {},
  loading: false,
};

export const changeResultSlice = createSlice({
  name: "changeResult",
  initialState,
  reducers: {
    changeResult: (state, action) => {},
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeather.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWeather.fulfilled, (state, action) => {
       state.loading = false;
        
        state.weatherData = action.payload;
      })
      .addCase(fetchWeather.rejected, (state) => {
        state.loading = false;
      });
  },
});

// Action creators are generated for each case reducer function
// export const { changeResult } = changeResultSlice.actions;
export { fetchWeather };
export default changeResultSlice.reducer;
