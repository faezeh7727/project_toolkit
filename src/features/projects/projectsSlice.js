/** @format */

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5000",
});
//get projects
export const GetProjects = createAsyncThunk(
  "projects/getProjects",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get("/projects");
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  },
);

const initialState = {
  loading: false,
  error: null,
  projects: [],
  statusFilter: "all",
  sortBy: "newest",
};

const ProjectReducer = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    },

    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      //get projects
      .addCase(GetProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(GetProjects.fulfilled, (state, action) => {
        state.loading = false;
        state.projects = action.payload;
      })

      .addCase(GetProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setStatusFilter, setSortBy } = ProjectReducer.actions;

export default ProjectReducer.reducer;
