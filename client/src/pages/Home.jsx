// -------------- HOME PAGE ------------>
//This page will contain the search and results
import React from "react";
import { useState } from "react";
import { Landing } from "../components/index";
import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";

// place the api commands at the top of page once imported
// Simple large Font with Hero Section

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <section id="center">
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>
      <div>
        <h1>Home</h1>
        <p>
          On mount page will trigger the token request from the servers{" "}
          <code>/validate</code> endpoint to check if a token is present, if
          none is available it will show a basic Landing form{" "}
          <code>Landing.jsx</code>that has a <code>login button</code> or a
          basic welcome back screen with <code>enter button</code> I will
          attempt to populate it with the user name and or email address.
        </p>
      </div>
      <Landing />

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
