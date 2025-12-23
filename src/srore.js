import { configureStore } from "@reduxjs/toolkit";
import usersSlice from "./features/usersSlice";

const store = configureStore({
    reducer:{
        usesreducer: usersSlice
    }
})
export default store