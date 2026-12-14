import React from 'react'
// come back later with more time to change this into a dummy component..
const SearchBar = ({handleSearch, query, e}) => {
  return (
    <div>
    <form>
      <input type='search' value={query} onChange={e} placeholder='Search Spotify'></input>

    </form>
      <h2>The Search Bar goes here and displays results below.</h2>
    </div>
    
  )
}

export default SearchBar    