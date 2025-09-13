import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ImgSlider from "./ImgSlider";
import NewDisneyPlus from "./NewDisneyPlus";
import Originals from "./Original";
import Recommends from "./Recomands";
import Trendings from "./Trending";
import Viewers from "./Viewers";
import { useDispatch, useSelector } from "react-redux";
import { selectUserName } from "../features/UserSlice";
import Movieapi from "../api/Movieapi";
import { Apikey } from "../api/Apikey";
import { AddEpisode, AddMovies, AddShows, GetSearchMovieitems } from "../features/MovieSlice";

const Home = () => {
  const dispatch = useDispatch();
  const userName = useSelector(selectUserName);
  const [MovieText,SetMovieText] = useState("a");
 
 const Searchterm = useSelector(GetSearchMovieitems);
 const [show , serShow] = useState(true);
 

  const FetchMovies = async (MovieText) => {
    const Response = await Movieapi.get(
      `?apikey=${Apikey} &s=${MovieText}&type=movie`
    );
    dispatch(AddMovies(Response.data))
  };
  
  const FetchShows = async (MovieText) => {
    const Response = await Movieapi.get(
      `?apikey=${Apikey} &s=${MovieText}&type=series`
    );
    dispatch(AddShows(Response.data))
  };
  const FetchEpisodes = async(MovieText)=>{
    const Response = await Movieapi.get(`?apikey=${Apikey}&s=${MovieText}&plot=short`);
    dispatch(AddEpisode(Response.data))
  }
useEffect(() => {
    FetchMovies(MovieText);
    FetchShows(MovieText)
    FetchEpisodes(MovieText)
  }, [userName]);
  useEffect(() => {
    FetchMovies(MovieText);
    FetchShows(MovieText)
    FetchEpisodes(MovieText)
  }, [userName]);
  useEffect(() => {
    FetchMovies(MovieText);
    FetchShows(MovieText)
    FetchEpisodes(MovieText)
  }, [window.location]);
  useEffect(() => {
    FetchMovies(Searchterm);
    FetchShows(Searchterm)
    FetchEpisodes(Searchterm)
  }, [userName,Searchterm]);

  console.log(Searchterm,"search");
  return (
    <Container>
      <ImgSlider />
      <Viewers />
      <Recommends />
      <NewDisneyPlus />
      <Originals />
      
    </Container>
  );
};
const Container = styled.main`
  position: relative;
  min-height: calc(100vh - 250px);
  overflow-x: hidden;
  display: block;
  top: 72px;
  padding: 0 calc(3.5vw + 5px);

  &:after {
    background: url("/images/home-background.png") center center / cover
      no-repeat fixed;
    content: "";
    position: absolute;
    inset: 0px;
    opacity: 1;
    z-index: -1;
  }
`;

export default Home;
