import { createSlice } from '@reduxjs/toolkit';
const orderSlice = createSlice({
  name: 'order',
  initialState: { orders: [] },
  reducers: { fetchOrdersSuccess: (state, action) => { state.orders = action.payload; } }
});
export const { fetchOrdersSuccess } = orderSlice.actions;
export default orderSlice.reducer;
