import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Contact from "./Contact";
import Blog from "./Blog";
import TestiMony from "./TestiMony";
import About from "./About";
import Header from "./Header";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/testimony" element={<TestiMony />} />
      </Routes>
    </>
  );
}

export default App;
