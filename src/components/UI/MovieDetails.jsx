import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import "./Card.css";

function MovieDetails() {
  //    const parsma = useParams()
  //    console.log(parsma);
  const movieData = useLoaderData();
  console.log(movieData);
  const { Poster, Title, Plot } = movieData;
  return (
    <li className="hero-container">
      <div className="main-container">
        <div className="poster-container">
          <img src={Poster} alt="" className="poster" />
        </div>
        <div className="ticket-container">
          <div className="ticket__content">
            <h4 className="ticket__movie-title">{Title}</h4>
            <p>{Plot}</p>
            <h4 className="ticket__current-price">Type: </h4>
            <h4 className="ticket__current-price">Type: </h4>
            <button className="ticket__buy-btn">Watch now</button>
          </div>
        </div>
      </div>
    </li>
  );
}

export default MovieDetails;
