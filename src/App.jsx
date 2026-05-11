import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MyKavita from "./pages/MyKavita";

import WriteKavita from "./pages/WriteKavita";
import About from "./pages/About";
import "./styles/App.css";



function App(){
    return(
        <Router>
            <Navbar/>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/kavita" element={<MyKavita/>}/>
        
                <Route path="/write" element={<WriteKavita/>}/>
                <Route path="/about" element={<About/>}/>
            

            </Routes>
        </Router>
    )
}

export default App
