import { configureStore } from '@reduxjs/toolkit'
import  userReducer  from "../features/UserSlice" 
// import moviesReducer from "../features/MoviesliceApi"
// import MovieReducer  from "../features/MovieSlice"
import Moviereducer from "../features/MovieSlice"

export const Store = configureStore({
    reducer:{
user:userReducer,
movies:Moviereducer,

    },
    
})