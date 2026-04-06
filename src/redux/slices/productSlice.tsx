import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Product } from "../types/productTypes";
import { getProducts } from "../../services/productService";

interface ProductState {
    products:Product[];
    loading:boolean;
    error:string|null;
}

const initialState: ProductState = {
    products: [],
    loading: false,
    error: null
};


export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async(_,{rejectWithValue})=>{
        try{
            const data = await getProducts();
            return data;
        }catch(error:any){
            return rejectWithValue(error.message || "Failed to fetch products");
        }
    }
)
const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers:{},
    extraReducers: (builder) => {
        builder
        .addCase(fetchProducts.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchProducts.fulfilled, (state, action) => {
            state.loading = false;
            state.products = action.payload;
        })
        .addCase(fetchProducts.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || null;
        });
    }
})

export default productSlice.reducer;