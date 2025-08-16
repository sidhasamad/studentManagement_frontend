import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8001/api/course';

export const fetchCourses = createAsyncThunk(
  'courses/fetchCourses',
  async () => {
    const response = await axios.get(`${API_URL}/getCourse`);
    return response.data.data;
  }
);

export const createCourse = createAsyncThunk(
  'courses/createCourse',
  async (courseData) => {
    const response = await axios.post(`${API_URL}/createCourse`, courseData);
    return response.data.data;
  }
);

export const updateCourse = createAsyncThunk(
  'courses/updateCourse',
  async ({ id, courseData }) => {
    const response = await axios.patch(`${API_URL}/updateCourse/${id}`, courseData);
    return response.data.data;
  }
);

export const deleteCourse = createAsyncThunk(
  'courses/deleteCourse',
  async (id) => {
    const response = await axios.delete(`${API_URL}/removeCourse/${id}`);
    return response.data.data;
  }
);

const courseSlice = createSlice({
  name: 'courses',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCourses.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchCourses.fulfilled, (state, action) => { state.loading = false; state.list = action.payload; })
      .addCase(fetchCourses.rejected, (state, action) => { state.loading = false; state.error = action.error.message; })

      .addCase(createCourse.fulfilled, (state, action) => { state.list.push(action.payload); })

      .addCase(updateCourse.fulfilled, (state, action) => {
        state.list = state.list.map(course => course._id === action.payload._id ? action.payload : course);
      })

      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.list = state.list.filter(course => course._id !== action.payload._id);
      });
  },
});

export default courseSlice.reducer;
