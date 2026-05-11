import React from "react";
import { Link } from "react-router-dom";

function Navbar(){
    
    return(
        <nav className="navbar">
            <h2 className="logo"></h2>
            <div className="links">
            <Link to="/" className="hero-btn">Home</Link>
            <Link to="/kavita" className="hero-btn">My Kavita</Link>
            <Link to="/write" className="hero-btn">Write Kavita</Link>
            <Link to="/about" className="hero-btn">About</Link>
            </div>

        </nav>
    )
}
export default Navbar