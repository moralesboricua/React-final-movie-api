
import React, { useState, useEffect } from 'react'



/* 

31123595

Send all data requests to:

http://www.omdbapi.com/?apikey=[yourkey]&

http://www.omdbapi.com/?apikey=[31123595]&

Poster API requests:

http://img.omdbapi.com/?apikey=[yourkey]&

http://img.omdbapi.com/?apikey=[31123595]&

*/ 



const Home = () => {

  const [movies, setMovies] = useState([]);

  async function main() {

    const movies = await fetch("http://www.omdbapi.com/?apikey=[31123595]&");
    const moviesData = await movies.json();
  }

    useEffect(() => {
    main();
  }, []);


  return (
    <div> Home </div>
    
  )
}

export default Home


