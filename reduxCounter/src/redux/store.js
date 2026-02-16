import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice"
//import themeReducer from "./themeSlice";


const store = configureStore({
    reducer: {
        counter : counterReducer, //we can give the name ad the reducer function is created by the rtk and that is anonymous,, n name
        //theme: themeReducer
    }
})

export default store