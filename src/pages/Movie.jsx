import React from "react";
import { useLoaderData } from "react-router-dom";
import Card from "../components/UI/Card";

function Movie() {
  const movieData = useLoaderData();
  console.log("movieData", movieData);

  return (
    <>
      <ul className="container grid grid-four--cols">
        {movieData.Search.map((curMovie) => (
          <Card key={curMovie.imdbID} curMovie={curMovie} />
        ))}
      </ul>

      {/* {movieData.map((curMovie) => (
        <Card key={curMovie.imdbID} curMovie={curMovie} />
      ))} */}
    </>
  );
}

export default Movie;
