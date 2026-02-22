import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "./CounterSlice.js";
const store = configureStore({
    reducer : {
        counterState:counterSlice.reducer,
    }
})

export default store;