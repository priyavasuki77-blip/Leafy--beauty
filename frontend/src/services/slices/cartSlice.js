import { createSlice } from '@reduxjs/toolkit';
const cartSlice = createSlice({
  name: 'cart',
  initialState: { cart: { cartItems: [] } },
  reducers: { fetchCartSuccess: (state, action) => { state.cart = action.payload; } }
});
export const { fetchCartSuccess } = cartSlice.actions;
export default cartSlice.reducer;
