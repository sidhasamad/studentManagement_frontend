import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:8001/api/auth'; 

export const registerUser = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {

    try {
      const response = await axios.post(`${API_URL}/register`, userData);
      return response.data;
      
    } catch (error) {
      return rejectWithValue(error.response.data);
    }

  }

);
//==============================================================
export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/login`, { email, password });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

