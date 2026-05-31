import React from "react";
import "../index.css";
import { BrowserRouter, Routes, Route, Link} from "react-router-dom";
import Home from "./Home.jsx";
import HireMe from "../Pages/HireMe.jsx";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <span>Ali</span>Dev
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <a href="#about">About</a>
        </li>


        <li>
          <Link to="/hire-me">Contact</Link>
        </li>
      </ul>

     
    </nav>
  );
}

export default Navbar;