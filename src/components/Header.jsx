import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-black py-4 border-b-4 border-yellow-400">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3">
          <img 
            src="/images/logo.png" 
            alt="Star Wars Logo" 
            className="w-auto"
          />
        </Link>
        
        <nav className="flex space-x-6">
          <Link to="/" className="text-yellow-400 hover:text-white transition-colors duration-200 font-orbitron">
            Home
          </Link>
          <Link to="/characters" className="text-yellow-400 hover:text-white transition-colors duration-200 font-orbitron">
            Characters
          </Link>
        </nav>
      </div>
    </header>
  );
}