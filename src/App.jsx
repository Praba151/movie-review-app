import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetails from "./components/MovieDetails";


function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("avengers");
  const [yearFilter, setYearFilter] = useState("");
  const API_KEY = "dc2c747b";
  useEffect(() => {
    fetchMovies();
  }, [search]);
  const fetchMovies = async () => {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
      );
      const data = await response.json();
      if(data.Search){
        setMovies(data.Search);
      }
      else{
        setMovies([]);
      }
    } catch(error){
      console.log(error);
    }
  };
  const years = [];
  for(let year = 2025; year >= 1980; year--){
    years.push(year.toString());
  }
  const filteredMovies = movies.filter((movie)=>{
    if(yearFilter === ""){
      return true;
    }
    return movie.Year === yearFilter;
  });
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div
            style={{
              padding:"20px",
              backgroundColor:"#f5f5f5",
              minHeight:"100vh"
            }}
          >
            <h1
              style={{
                textAlign:"center",
                color:"#333",
                marginBottom:"30px"
              }}>
              Movie Review App
            </h1>
            <div
              style={{
                display:"flex",
                justifyContent:"center",
                alignItems:"center",
                gap:"15px",
                marginBottom:"30px"
              }}
            >
              <SearchBar
                search={search}
                setSearch={setSearch}
              />
              <select
                value={yearFilter}
                onChange={(e)=>setYearFilter(e.target.value)}
                style={{
                  padding:"10px",
                  width:"200px",
                  borderRadius:"5px",
                  border:"1px solid #ccc"
                }}
              >
                <option value="">
                  Filter by Year
                </option>
                {
                  years.map((year)=>(
                    <option
                      key={year}
                      value={year}
                    >
                      {year}
                    </option>
                  ))
                }
              </select>
            </div>
            <div
              style={{
                display:"grid",
                gridTemplateColumns:
                "repeat(auto-fit,minmax(250px,1fr))",
                gap:"25px"
              }}
            >
              {
                filteredMovies.map((movie)=>(
                  <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                  />
                ))
              }
            </div>
          </div>
        }
      />
      <Route
        path="/movie/:id"
        element={<MovieDetails />}
      />
    </Routes>
  );
}
export default App;