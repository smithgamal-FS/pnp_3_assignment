// --------------- ABOUT -------------->
// This will explain how the site works inside an accordion and give some basic links/information
import React from "react";
import { useState } from "react";
import heroImg from "../assets/hero.png";
import reactLogo from "../assets/react.svg";
import viteLogo from "../assets/vite.svg";

// This page will detail how the site works and its use

export default function About() {
  const [count, setCount] = useState(0);

  return (
    <section id="center">
      <div className="hero">
        <img src={heroImg} className="base" width="170" height="179" alt="" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
      </div>
      <div>
        <h1>About</h1>
        <p>
          This page will have a brief overview of how the site works and its use
          with links to the <code> Git Repo</code>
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
