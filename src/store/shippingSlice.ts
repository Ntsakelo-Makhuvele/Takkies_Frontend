import {createSlice,type PayloadAction} from '@reduxjs/toolkit';

export interface ShippingData{
        firstName:string,
            lastName:string,
            email:string,
            mobile:string,
            streetAddress:string,
            region:string,
            surbub:string,
            postalCode:string
}

const shippingSlice = createSlice({
    name:'shipping',
    initialState:{} as ShippingData,
    reducers:{
        setShipping(state,action:PayloadAction<ShippingData>){
           return action.payload
        }
    }
})

export const {setShipping} = shippingSlice.actions;
export default shippingSlice.reducer;