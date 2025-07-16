import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { apiPOST } from '../utils/apiHelper';
import { axiosApi } from '../services/axios';
import { toast } from 'react-toastify';

export const loginUser = createAsyncThunk(
  'user/loginUser',
  async ({ userDetails }, { rejectWithValue }) => {
    // const role = userDetails?.role === 'admin' ? 'admin' : 'vet';

    let roleEndpoint = ""
    if (userDetails?.role === 'superadmin') {
      roleEndpoint = 'superadmin';
    } else if (userDetails?.role === 'admin') {
      roleEndpoint = 'admin';
    } else {
      roleEndpoint = 'vet'; // Includes vet, nurse, etc.
    }

    try {
      const response = await apiPOST(`/${roleEndpoint}/login`, userDetails);
      const result = response?.data;
      console.log(result)
      if (result?.code === 200) {
        localStorage.setItem('accesstoken', result.data.tokens.access.token);
        localStorage.setItem('refreshToken', result.data.tokens.refresh.token);
        localStorage.setItem('role', roleEndpoint);
        const userData = result.data.user || result.data.admin || {};
        return { ...userData, roleEndpoint, status: "success" };
      } else if (result?.code === 201) {
        console.error('Login failed, if else');

        return {
          status: 'otp_required',
          token: result?.data?.otpResult?.data?.token,
          email: userDetails.email,
          hospitalId: userDetails.hospitalId,
        };
      } else {
        console.error('Login failed,else');
        toast.error(result?.data || 'Login failed');
        return rejectWithValue(result?.message);
      }
    } catch (error) {
      console.error('Login error:');
      return rejectWithValue('An error occurred. Please try again.');
    }
  }
);

export const loginThroughVerification = createAsyncThunk(
  'user/loginThroughVerification',
  async (userDetails, { rejectWithValue }) => {
    try {
      const response = await apiPOST('/admin/verfy-otp-registration', userDetails);
      const result = response?.data;
      if (result?.code === 200) {
        localStorage.setItem('accesstoken', result.data.tokens.access.token);
        localStorage.setItem('refreshToken', result.data.tokens.refresh.token);
        localStorage.setItem('role', 'admin');
        return result.data.admin;
      } else {
        toast.error(result?.data || 'Something went wrong');
        return rejectWithValue(result?.message);
      }
    } catch (error) {
      return rejectWithValue('An error occurred. Please try again.');
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  'user/fetchCurrentUser',
  async (_, { rejectWithValue }) => {
    const token = localStorage.getItem('accesstoken');
    const role = localStorage.getItem('role');

    if (!token || !role) return rejectWithValue('No token or role found');

    try {
      // const endpoint = role === 'admin' ? '/auth/get-current-admin' : '/auth/get-current-vet';
      let endpoint = '';

      if (role === 'admin') {
        endpoint = '/auth/get-current-admin';
      } else if (role === 'vet' || role === 'nurse') {
        endpoint = '/auth/get-current-vet';
      }
      const response = await axiosApi.get(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      
      console.log(response);

      return { ...response.data.data, role };
    } catch (error) {
      return rejectWithValue('Failed to fetch user');
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    user: undefined,
    loading: false,
    error: null,
  },
  reducers: {
    logoutAction: (state) => {
      state.user = undefined;
      localStorage.removeItem('accesstoken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('role');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginThroughVerification.fulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addCase(fetchCurrentUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.loading = false;
        state.user = null;
      });
  },
});

export const { logoutAction } = userSlice.actions;
export default userSlice.reducer;
