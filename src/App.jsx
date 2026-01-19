import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
// App.jsx
import "./App.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <>
      <Navbar setActiveSection={setActiveSection} />

      <Hero key={`home-${activeSection}`} />
      <About key={`about-${activeSection}`} />
      <Skills key={`skills-${activeSection}`} />
      <Experience key={`experience-${activeSection}`} />
      <Projects key={`projects-${activeSection}`} />
      <Contact key={`contact-${activeSection}`} />
    </>
  );
}
