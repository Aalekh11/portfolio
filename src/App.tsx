import React from "react";
import "./App.css";
import Header from "./Components/Header/Header";
import Home from "./Components/Home/Home";
import Skills from "Components/skills/skills";
import Experience from "Components/Experience/Experience";
import Works from "Components/Works/Works";
import Contact from "Components/Contact";
import Footer from "Components/Footer/Footer";
import Reveal from "./Components/Reveal";

function App() {
  return (
    <div className="overflow-x-hidden bg-black">
      <Header />
      <Home />
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal delay={0.1}>
        <Skills />
      </Reveal>
      <Reveal delay={0.15}>
        <Works />
      </Reveal>
      <Reveal delay={0.2}>
        <Contact />
      </Reveal>
      <Footer />
    </div>
  );
}

export default App;
