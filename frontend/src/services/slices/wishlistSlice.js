import { createSlice } from '@reduxjs/toolkit';
const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { wishlist: { products: [] } },
  reducers: { fetchWishlistSuccess: (state, action) => { state.wishlist = action.payload; } }
});
export const { fetchWishlistSuccess } = wishlistSlice.actions;
export default wishlistSlice.reducer;
