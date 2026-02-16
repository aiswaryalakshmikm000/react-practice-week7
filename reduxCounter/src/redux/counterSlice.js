import {createSlice} from "@reduxjs/toolkit"

const counterSlice = createSlice({
name: "counter",
initialState: {count: 0},
reducers: {
    increment:(state) => { // increment , dec, reset keys are the reducer nad values are the reducer functions
        state.count += 1 // immer automatically so this 
    },
    decrement: (state) => {
        state.count = state.count<=0 ? 0 : state.count-1
    },
    reset: (state) => {
        state.count = 0
    }
}
})

export const {increment, decrement, reset} = counterSlice.actions // 1) =================automaticaly create action creators : same as this code : like fn incremnt () {  return {type: "counter/increment" }} like dec and rest

export default counterSlice.reducer // 3) =================Creates the reducer function
//not counterSlice.reducers because its obj and store expects reducer functions


// 2) =================automatically create action types
// counter/increment  .... counter name
// counter/decrement
// counter/reset



//configueStore advantages : 
// ✔ Automatically sets up Redux DevTools
// ✔ Automatically includes Redux Thunk middleware
// ✔ Works perfectly with createSlice
// ✔ Clean and minimal code
// ✔ Supports mutation through Immer (you can write state.value++)
// ✔ Best practice for modern Redux


// createStore old method :  
//by redux, A lot of broilerplate code, middleware Must add manually, 
// devttol: Must configure manually, dont support slice