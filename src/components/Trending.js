import React from "react";
import styled from "styled-components";
import { Apikey } from "../api/Apikey";
import Movieapi from "../api/Movieapi";
import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DeletItem, GetSearchitems, Serchitem } from "../features/MovieSlice";

const Trending = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const Searchitem = useSelector(GetSearchitems);
  console.log(Searchitem, "seacrchitem");

  const FetchTrendins = async () => {
    const Response = await Movieapi.get(`?apikey=${Apikey}&i=${id}&plot=full`);
    dispatch(Serchitem(Response.data));
  };
  console.log(id, "imdb");
  useEffect(() => {
    FetchTrendins();
    return () => {
      dispatch(DeletItem());
    };
  }, [id,dispatch]);

  return (
    <>
      {Object.keys(Searchitem).length == 0 ? (
        <ContainerSerch>....Loding</ContainerSerch>
      ) : (
        <ContainerSerch>
          <h1>Trendings search</h1>
          <p>{Searchitem.Actors}</p>
          <img src={Searchitem.Poster} alt="poster" />
          <p>{Searchitem.Awards}</p>
          <p>{Searchitem.Country}</p>
          <p>{Searchitem.Title}</p>
          <p>{Searchitem.Runtime}</p>
          <p>{Searchitem.Writer}</p>
          <p>{Searchitem.Year}</p>
          <Link to="/home">
            <button>Go back to Homepage</button>
          </Link>
        </ContainerSerch>
      )}
    </>
  );
};

const ContainerSerch = styled.div`
  margin-top: 82px;
  text-align: center;
`;

export default Trending;
