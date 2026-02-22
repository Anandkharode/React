import {createSlice} from "@reduxjs/toolkit"

const counterSlice = createSlice({
    name : "CounterSlice",
    initialState:{
        count :0,
        name : "anand",
    },
    reducers:{
        increment: (state) =>{
            state.count+=1;
        },
        decrement:(state) => {
            state.count-=1;
        }
    }
    
})

export default counterSlice;