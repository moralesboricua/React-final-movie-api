import React from 'react'

const Home = () => {
  return (
    async function main(filter, searchValue) {
    
    

    const movies = await fetch("https://ghibli-api.vercel.app/api/films");
    const moviesData = await movies.json();
        const userListElement = document.querySelector(".movies");
    }
  )
}

export default Home


