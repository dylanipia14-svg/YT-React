//import React from 'react'
import { Routes, Route } from "react-router-dom";
import Header from "./Componentes/Header.jsx";
import Navbar from "./Componentes/Navbar.jsx";
import Footer from "./Componentes/Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import Nosotros from "./pages/Nosotros.jsx";
import Programas from "./pages/Programas.jsx";
import Admisiones from "./pages/Admisiones.jsx";
import Contacto from "./pages/Contacto.jsx";

function App() {
  return (
    <>
    <Header/>
    <Navbar/>
    <main className="main">
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros/>}/>
        <Route path="/programas" element={<Programas />} />
        <Route path="/admisiones" element={<Admisiones />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </main>
    <Footer/>
    </>
  )
}

export default App
