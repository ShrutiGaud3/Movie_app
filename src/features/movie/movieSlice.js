import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const movieSlice = createSlice({
  name: "movie",
  initialState: {
    movies: [],
    
    isLoading: false,
    isSuccess: false,
    isError: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllMovies.pending, (state, action) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(getAllMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.movies = action.payload;
        state.isError = false;
      })
      .addCase(getAllMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
        state.movies = [];
        state.isError = action.payload;
      })
       .addCase(findMovies.pending, (state, action) => {
        state.isLoading = true;
        state.isSuccess = false;
        state.isError = false;
      })
      .addCase(findMovies.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.movies = action.payload;
        state.isError = false;
      })
      .addCase(findMovies.rejected, (state, action) => {
        state.isLoading = false;
        state.isSuccess = false;
      state.movies =[]
        state.isError = action.payload;
      })

     
  },
});

export default movieSlice.reducer;

export const getAllMovies = createAsyncThunk(
  "FETCH/MOVIE",
  async ({ genre, year }, thunkAPI) => {


    try {

       const objParam = {};

      if (genre) {
        objParam.genres = genre;
      }

      if (year) {
        objParam.startYear = year;
      }

      const response = await axios.get(
        "https://api.imdbapi.dev/titles?types=MOVIE" ,{params : objParam}
      );
      //    console.log(response.data.titles);
      return response.data.titles;
    } catch (error) {
      console.log(error);
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

export const findMovies = createAsyncThunk("FIND/MOVIE" , async(query, thunkAPI)=> {
    try {
        const response = await axios.get(`https://api.imdbapi.dev/search/titles?query=${query}`)
         console.log(response.data.titles);
        return response.data.titles
       
        
    } catch (error) {
           const message = error.response.data.message || "";
         return thunkAPI.rejectWithValue(message);
    
    }
})
