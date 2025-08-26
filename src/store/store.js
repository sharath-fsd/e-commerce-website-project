import {configureStore} from "@reduxjs/toolkit"
import cartSliceReduser from "./cartSlice"


export const store = configureStore({

    reducer : {
        cart : cartSliceReduser
    }

})