// -------------- APP ------------ >

import { Routes, Route } from "react-router";
import { Header, Footer, ToolBar } from "./components/index";
import { Home, Search, About } from "./pages/index";
import './App.css'



function App() {
  return (
    <>
      <Header />

      <div className="ticks"></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <div className="ticks"></div>

      <ToolBar />

      <div className="ticks"></div>
      <Footer />
    </>
  );
}

export default App
