import React from "react";
import { Link } from "react-router-dom";

export default function CharacterCard({ character }) {
  return (
    <Link
      to={`/characters/${character.url.split('/')[5]}`}
      className="block p-6 bg-gray-800 border border-yellow-400 rounded-lg hover:bg-gray-700"
    >
      <h5 className="text-2xl font-bold text-yellow-400 mb-2">
        {character.name}
      </h5>
      <p className="text-white">Genre: {character.gender}</p>
      <p className="text-white">Birth year: {character.birth_year}</p>
      <p className="text-white">Height: {character.height} cm</p>
    </Link>
  );
}