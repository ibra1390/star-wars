import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black border-t-4 border-yellow-400 py-6">
      <div className="container mx-auto px-4 text-center">
        <p className="text-yellow-400 font-orbitron">
          STAR WARS API
        </p>
        <p className="text-gray-400 text-sm mt-2">
          © 2025 - May the force be with you
        </p>
      </div>
    </footer>
  );
}