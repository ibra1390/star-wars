import React, { useState } from "react";
import { useFetch } from "../Hooks/useFetch";
import Loader from "../components/Loader";
import CharacterCard from "../components/CharacterCard";

export default function Characters() {
  const [search, setSearch] = useState("");
  
  const { data, loading, error } = useFetch(
    "https://swapi.dev/api/people/"
  );

  const filteredCharacters = data?.results?.filter(character =>
    character.name.toLowerCase().includes(search.toLowerCase())
  );

  
  if (loading) return <Loader />;
  
  if (error) {
    return <p>Error: {error.message}</p>;
  }

  return (
    <div className="p-4 bg-black min-h-screen">
      <div className="max-w-md mx-auto mb-8">
        <input 
          type="text"
          placeholder="Search character..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border border-yellow-400 rounded bg-gray-900 text-white placeholder-gray-400"
        />
      </div>

      {/* GRID DE CARDS */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredCharacters?.map((character) => (
          <CharacterCard key={character.url} character={character} />
        ))}
      </div>
    </div>
  );
}