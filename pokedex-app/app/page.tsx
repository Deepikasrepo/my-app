"use client";

import { useState } from "react";
import PokemonList from "./components/PokemonList";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 to-red-700 flex flex-col items-center justify-start pt-20 p-4">
      {/* Pokedex Title */}
      <h1 className="text-4xl font-bold text-center text-white mb-6 drop-shadow-lg">
        POKÉDEX
      </h1>

      {/* Search Input Field */}
      <div className="relative w-full max-w-md">
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
          <svg
            className="w-6 h-6 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search Pokedex..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-6 py-2 rounded-lg border-2 border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500 shadow-lg text-base"
        />
      </div>

      {/* Search Results Display */}
      {searchTerm && (
        <div className="mt-4 p-4 bg-gray-800 rounded-xl border-2 border-gray-600 max-w-md w-full">
          <p className="text-white text-center">
            Searching for: <span className="text-yellow-300 font-bold">{searchTerm}</span>
          </p>
        </div>
      )}

      {/* Pokemon List Component */}
      <PokemonList />
    </div>
  );
}