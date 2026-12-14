// ------------- SEARCH PAGE ------------>
//This will be the page  for searching and displaying results.

import React from "react";
import { useState } from "react";
import { SearchBar } from "../components/index";
import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";

// Will come back and expand how the page shows the results and the type of result content

export default function Search() {
  const [count, setCount] = useState(0);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false)

  const handleSearch = async (e) =>{
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);

    try {
      const searchResults = await fetch(
        `http://127.0.0.1:3001/spotify/v1/search?q=${encodeURIComponent(query)}&type=track,artist,album,playlist,show`,
        { credentials: "include" }
    );

    const data = await searchResults.json();
    if (!searchResults.ok) {throw new Error(`${searchResults.status}: ${data.message}`);}
    setResults(data);
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }

  }
  // for early testing
  // console.table(results)
 
   return (
     <section id="center">
       <div>
         <form onSubmit={handleSearch}>
           <input
             type="search"
             value={query}
             onChange={(e) => setQuery(e.target.value)}
             placeholder="Search Spotify"
           ></input>
           <button type="submit" disabled={loading}>
             {loading ? "Searching..." : "Search"}
           </button>
         </form>
         <h2>The Search Bar goes here and displays results below.</h2>
         {results?.tracks?.items.filter(Boolean).map((track) => (
           <p key={track.id}>
             {track.name} by {track.artists.map((a) => a.name).join(", ")}
           </p>
         ))}
       </div>

       <div className="hero">
         <img src={heroImg} className="base" width="170" height="179" alt="" />
         <img src={reactLogo} className="framework" alt="React logo" />
         <img src={viteLogo} className="vite" alt="Vite logo" />
       </div>
       <div>
         <h1>Search</h1>
         <p>
           This page connects to the <code>spotify/v1/search</code> endpoint of
           the server to conduct and display the the searches. It triggers the
           validation process on each call and return/display the results.
         </p>
       </div>

       {/* Old template stuff to clean up later */}
       <button
         type="button"
         className="counter"
         onClick={() => setCount((count) => count + 1)}
       >
         Count is {count}
       </button>
     </section>
   );
}
