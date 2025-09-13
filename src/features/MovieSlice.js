// // import { createSlice } from "@reduxjs/toolkit";

const { createAsyncThunk, createSlice } = require("@reduxjs/toolkit")
const { Apikey } = require("../api/Apikey")
const { default: Movieapi } = require("../api/Movieapi")

// import { createSlice } from "@reduxjs/toolkit";

// import { createSlice } from "@reduxjs/toolkit"

    
// // const intialstate ={
// //     recommend:null,
// //     newDisney:null,
// //     originals:null,
// //     trendings:null,
// // };

// // const movieSlice = createSlice({
// //     name :"movies",
// //     intialstate,
// //     reducers:{
// //         Setmovies:(state,action)=>{
// //             state.recommend = action.payload.recommend;
// //             state.newDisney = action.payload.newDisney;
// //             state.originals = action.payload.recommend;
// //             state.trendings = action.payload.trendings;
// //         }

// //     },

// // });
// // export const {Setmovies} = movieSlice.actions;
// // export const selectRecommend = (state)=>state.movies.recommend;
// // export const selectNewdisney = (state)=>state.movies.newDisney;
// // export const selectoriginals = (state)=> state.movies.originals;
// // export const selecttrendings = (state)=> state.movies.trendings;
// // export default movieSlice.reducer



// // import { createSlice } from "@reduxjs/toolkit";

// // const initialState = {
// //   recommend: null,
// //   newDisney: null,
// //   original: null,
// //   trending: null,
// // };

// // const movieSlice = createSlice({
// //   name: "movie",
// //   initialState,
// //   reducers: {
// //     setMovies: (state, action) => {
// //       state.recommend = action.payload.recommend;
// //       state.newDisney = action.payload.newDisney;
// //       state.original = action.payload.original;
// //       state.trending = action.payload.trending;
// //     },
// //   },
// // });

// // export const { setMovies } = movieSlice.actions;


// // export const selectRecommend = (state) =>state.movie.recommend;
// // export const selectNewDisney = (state) => state.movie.newDisney;
// // export const selectOriginal = (state) => state.movie.original;
// // export const selectTrending = (state) => state.movie.trending;

// // export default movieSlice.reducer;

// const initialState ={
//     movies:[],
// }
// const MovieSlice = createSlice({
//     name:"Movies",
//     initialState,
//     reducers:{
//         Addmovies:(state,{payload})=>{
//             state.movies= payload;
//         }
//     }
// });

// export const {Addmovies} = MovieSlice.actions;
// export const  SelectMovies = (state)=>state.Movies.movies;
// export default MovieSlice.reducer()

const initialState = {
    Movies:[],
    Shows :[],
    Episodes:[],
    Searchitem:[],
    SearchMovieItem:(""),
    
}
// const MovieText ="Harry";
// export const FetchMovies = createAsyncThunk((
//     "Movies/FetchMovies",
//     async ()=>{
//         const Response = await Movieapi .get(
//         `?apikey=${Apikey} &s=${MovieText}&type=movie`
//         );
//         return Response.data;
//     }
    
    
// ))
export const MovieSlice = createSlice({
    name:"movies",
    initialState,
    reducers:{
        AddMovies:(state,action)=>{
    state.Movies= action.payload

        },
        AddShows:(state,action)=>{
            state.Shows= action.payload
        
                },
        AddEpisode:(state,action)=>{
            state.Episodes= action.payload
        } ,
        Serchitem:(state,action)=>{
            state.Searchitem=action.payload
        },       
        RemoveMovies:(state)=>{
            state.Movies=[]
        },
        SearchMovieterm:(state,action)=>{
            state.SearchMovieItem= action.payload
        },
        DeletItem:(state)=>{
            state.Searchitem=[]
        }

    },
    // extraReducers:{
    //     [FetchMovies.pending]:()=>{

    //         console.log("pending");
    //     },
    //     [FetchMovies.fulfilled]:(state,actions)=>{
    //         console.log("sucess");
    //         return{
    //             ...state,Movies:actions.payload
            
    //         }
    //     }
    // }
})
export const {AddMovies,AddShows,AddEpisode,Serchitem,SearchMovieterm,DeletItem} = MovieSlice.actions;
export const GetMovies = (state)=>state.movies.Movies;
export const GetShows = (state)=>state.movies.Shows;
export const GetEpisodes = (state)=>state.movies.Episodes;
export const GetSearchitems = (state)=>state.movies.Searchitem;
export const GetSearchMovieitems = (state)=>state.movies.SearchMovieItem;

export default  MovieSlice.reducer; 