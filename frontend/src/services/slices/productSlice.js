import { createSlice } from '@reduxjs/toolkit';
const productSlice = createSlice({
  name: 'product',
  initialState: { products: [], product: null },
  reducers: {
    getProductsSuccess: (state, action) => { state.products = action.payload.products; },
    getProductSuccess: (state, action) => { state.product = action.payload; }
  }
});
export const { getProductsSuccess, getProductSuccess } = productSlice.actions;
export default productSlice.reducer;
