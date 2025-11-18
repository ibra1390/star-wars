import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-8">
      <img 
        src="/images/hero.jpg" 
        alt="Hero Imagen" 
        className="w-full max-w-4xl rounded-lg shadow-2xl mb-8 border-4 border-yellow-400"
      />
      <Link 
        to="/characters"
        className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-300"
      >
        BUSCAR PERSONAJES
      </Link>
    </div>
  );
}