import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8001/api/admin'; 

export const fetchStudents = createAsyncThunk(
  'students/fetchStudents',
  async () => {
    const response = await axios.get(`${API_URL}/students`);
    return response.data.data;
  }
);

export const addStudent = createAsyncThunk(
  'students/addStudent',
  async ({ name, email, password }) => {
    const response = await axios.post(`${API_URL}/student`, { name, email, password });
    return response.data.data;
  }
);

export const deleteStudent = createAsyncThunk(
  'students/deleteStudent',
  async (id) => {
    const response = await axios.delete(`${API_URL}/students/${id}`);
    return response.data.data;
  }
);

const studentSlice = createSlice({
  name: 'students',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchStudents.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudents.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchStudents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // Add
      .addCase(addStudent.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      // Delete
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.list = state.list.filter(student => student._id !== action.payload._id);
      });
  },
});

export default studentSlice.reducer;
