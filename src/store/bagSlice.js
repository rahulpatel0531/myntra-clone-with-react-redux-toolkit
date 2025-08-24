import { createSlice } from "@reduxjs/toolkit";

const bagSlice = createSlice({
    name:'bag',
    initialState:['003', '005', '008'],
    reducers:{
        addToBag : (state, actions) => {
            state.push(actions.payload) 
        },
        removeFromBag : (state, action) => {
            return state.filter((itemId) => itemId !== action.payload)
        }
    }
})

export const bagActions = bagSlice.actions;
export default bagSlice; 