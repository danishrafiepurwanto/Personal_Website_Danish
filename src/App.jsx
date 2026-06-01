import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"

import Hero from "./components/Hero"
import AboutMe from "./components/AboutMe"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Footer from "./components/Footer"
import Gallery from "./components/Gallery"

function Home() {
  return (
    <>
      <Navbar />

      <Hero />
      <AboutMe />
      <Skills />
      <Projects />
      <Experience />
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME PAGE */}
        <Route path="/" element={<Home />} />

        {/* GALLERY PAGE */}
        <Route path="/gallery" element={<Gallery />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App