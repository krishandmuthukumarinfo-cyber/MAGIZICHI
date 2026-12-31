import "./App.css";
import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import About from "./component/About";
import Home from "./component/Home";
import Skills from "./component/Skills";

import Contact from "./component/Contact";
import Login from "./component/Login";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`Container ${darkMode ? "dark" : "light"}`}>
      {/* Animated Background */}
      <div className="background-effects">
        <div className="wave wave-one"></div>
        <div className="wave wave-two"></div>
        <div className="wave wave-three"></div>
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="dot-field"></div>
      </div>

      <BrowserRouter>
        {/* Header */}
        <header className="header">
          <h1 className="logo">MY WEBSITE</h1>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </header>

        {/* Navigation */}
        <nav className="navbar">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/skill">Skill</Link>
         
          <Link to="/contact">Contact</Link>
          <Link to="/login" className="login-link">
            Login
          </Link>
        </nav>

        {/* Pages */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skill" element={<Skills />} />
            
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
