// store/store.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import { loggerMiddleware } from "../LoggerMiddleware";

const store = configureStore({
  reducer: { counter: counterReducer },

  //middleware intergration in the store by using configurestore
  middleware: (getDefaultMiddleware) => {
    getDefaultMiddleware().concat(loggerMiddleware)
  }

});

export default store;

