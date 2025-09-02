import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  users: [],
  totalUploads: 0,
  totalCharts: 0,
  storageUsed: 0,
  loading: false,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setUsers: (state, action) => {
      state.users = action.payload;
    },
    deleteUser: (state, action) => {
      state.users = state.users.filter(user => user.id !== action.payload);
    },
    setStats: (state, action) => {
      state.totalUploads = action.payload.totalUploads;
      state.totalCharts = action.payload.totalCharts;
      state.storageUsed = action.payload.storageUsed;
    },
  },
});

export const { setLoading, setUsers, deleteUser, setStats } = adminSlice.actions;
export default adminSlice.reducer;
