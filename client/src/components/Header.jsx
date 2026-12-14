// --------------- HEADER -------------->

// stylize the link buttons
import React from "react";
import { Routes, Route, Link } from "react-router";

const Header = () => {
  return (
    <>
      <header id="header">
        <nav>
          <Link to="/">Home</Link>
          <Link to="/search">Search</Link>
          <Link to="/about">About</Link>
        </nav>
      </header>
      <Routes>
        {/* // ------------- ROUTES --------------> */}
        {/* double check the use of element and the divs */}
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/search" element={<div>Search Page</div>} />
        <Route path="/about" element={<div>About Page</div>} />
      </Routes>
    </>
  );
};

export default Header;