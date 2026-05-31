import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Router, Route } from "react-router-dom";
import Registration from "./Pages/Registration.jsx";
import "./index.css";
import Navbar from "./Components/Header.jsx";
import Footer from "./Components/Footer.jsx";
import Home from "./Components/Home.jsx";
import Layout from "./Components/Layout.jsx";
import Login from "./Pages/Login.jsx";
import Contact from "./Pages/Contact.jsx";
import HireMe from "./Pages/HireMe.jsx";


function App() {
  
  return (
    <>
       <Routes>
  <Route path="/" element={<Layout />}>
    
    <Route index element={<Home />} />
    <Route path="Login" element={<Login/>} />
    <Route path="Registration" element={<Registration />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/hire-me" element={<HireMe />} />
    

  </Route>
</Routes>
      </>
      
  );
}

export default App;