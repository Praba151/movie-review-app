import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import StarRating from "./StarRating";

function MovieDetails(){
  const {id}=useParams();
  const [movie,setMovie]=useState(null);
  const API_KEY="dc2c747b";
  useEffect(()=>{
    async function fetchMovie(){
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
      );
      const data = await response.json();
      console.log(data);
      setMovie(data);
    }
    fetchMovie();
  },[id]);
  if(!movie){
    return <h1>Loading...</h1>
  }
  return(
    <div
      style={{
        padding:"20px",
        background:"#f4f4f4",
        minHeight:"100vh"
      }}
    >
      <Link to="/">
        <button>
          Back
        </button>
      </Link>
      <div
        style={{
          display:"flex",
          gap:"30px",
          marginTop:"20px"
        }}
      >
        <img
          src={movie.Poster}
          alt={movie.Title}
          width="300"
        />
        <div>
          <h1>
            {movie.Title}
          </h1>
          <p>
            Year: {movie.Year}
          </p>
          <p>
            Genre: {movie.Genre}
          </p>
          <p>
            Director: {movie.Director}
          </p>
          <p>
            Actors: {movie.Actors}
          </p>
          <p>
            IMDB Rating: {movie.imdbRating}
          </p>
          <p>
            {movie.Plot}
          </p>

        </div>
      </div>
    </div>
  )
}


export default MovieDetails;