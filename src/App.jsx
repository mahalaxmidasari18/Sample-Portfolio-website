import React from 'react'
import {Routes, Route } from 'react-router-dom'
import Home from "./pages/Home"
import Skills from './components/Skills.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'



const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App
