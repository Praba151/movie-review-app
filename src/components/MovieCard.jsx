import { Link } from "react-router-dom";
import StarRating from "./StarRating";

function MovieCard({ movie }) {

  return (
    <div
      style={{
        width:"250px",
        backgroundColor:"white",
        borderRadius:"10px",
        padding:"10px",
        boxShadow:"0 0 10px lightgray",
      }}
    >

      <img
        src={movie.Poster}
        alt={movie.Title}
        style={{
          width:"100%",
          height:"350px",
          objectFit:"cover",
        }}
      />


      <h3>
        {movie.Title}
      </h3>


      <p>
        Year: {movie.Year}
      </p>
      <StarRating movieId={movie.imdbID} />


      <Link to={`/movie/${movie.imdbID}`}>
        <button
          style={{
            backgroundColor:"#007bff",
            color:"white",
            border:"none",
            padding:"10px",
            cursor:"pointer",
            borderRadius:"5px",
          }}
        >
          View Details
        </button>
      </Link>


    </div>
  );
}

export default MovieCard;