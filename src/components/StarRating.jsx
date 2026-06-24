import { useState } from "react";

function StarRating({movieId}) {
  const [rating,setRating] = useState(
    Number(localStorage.getItem(`rating-${movieId}`)) || 0
  );
  function handleRating(star){
    setRating(star);
    localStorage.setItem(
      `rating-${movieId}`,
      star
    );
  }
  return(
    <div>
      {[1,2,3,4,5].map((star)=>(
        <span
          key={star}
          onClick={()=>handleRating(star)}
          style={{
            cursor:"pointer",
            fontSize:"25px",
            color: star <= rating ? "gold" : "gray"
          }}
        >
          ★
        </span>
      ))}
      <p>
        Rating: {rating}/5
      </p>
    </div>
  )
}
export default StarRating;