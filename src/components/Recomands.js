import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { GetMovies } from "../features/MovieSlice";
import { Link, useParams } from "react-router-dom";
// import { Addmovies } from "../features/MovieSlice";
// import { selectRecommend } from "../features/movie/movieSlice";

const Recommends = (props) => {
  const Movies = useSelector(GetMovies);
  const { id } = useParams();
  console.log(Movies);
  const RenderMovies =
    Movies.Response == "True" ? (
      Movies.Search.map((movie) => (
        <Wrap>
          <Link to={`/Watchind/${movie.imdbID}`}>
            <img src={movie.Poster} alt={movie.title} />
          </Link>
        </Wrap>
      ))
    ) : (
      <h1>{Movies.error}</h1>
    );

  return (
    <>
      {window.location == "http://localhost:3000/Recomends" ? (
        <ContainerSerch>
          <h4>Recommended for You</h4>
          <ContentSearch>{RenderMovies}</ContentSearch>
        </ContainerSerch>
      ) : (
        <Container>
          <h4>Recommended for You</h4>
          <Content>{RenderMovies}</Content>
        </Container>
      )}
    </>
  );
};

const Container = styled.div`
 
`;
const ContainerSerch = styled.div`
  margin-top: 90px;
  text-align: center;
`;
const ContentSearch = styled.div`
  display: grid;
  grid-gap: 25px;
  gap: 25px;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  
`;

const Content = styled.div`
  display: grid;
  grid-gap: 25px;
  gap: 25px;
  grid-template-columns: repeat(8, minmax(0, 1fr));

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Wrap = styled.div`
  padding-top: 56.25%;
  border-radius: 10px;
  box-shadow: rgb(0 0 0 / 69%) 0px 26px 30px -10px,
    rgb(0 0 0 / 73%) 0px 16px 10px -10px;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  transition: all 250ms cubic-bezier(0.25, 0.46, 0.45, 0.94) 0s;
  border: 3px solid rgba(249, 249, 249, 0.1);

  img {
    inset: 0px;
    display: block;
    height: 100%;
    object-fit: cover;
    opacity: 1;
    position: absolute;
    transition: opacity 500ms ease-in-out 0s;
    width: 100%;
    z-index: 1;
    top: 0;
  }

  &:hover {
    box-shadow: rgb(0 0 0 / 80%) 0px 40px 58px -16px,
      rgb(0 0 0 / 72%) 0px 30px 22px -10px;
    transform: scale(1.05);
    border-color: rgba(249, 249, 249, 0.8);
  }
`;

export default Recommends;
