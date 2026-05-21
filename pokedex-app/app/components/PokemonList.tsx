"use client";

import { useState, useEffect } from "react";
import PokemonCard from "./PokemonCard";
import { Pokemon } from "../types/pokemon";
import { fetchPokemonList } from "../lib/api";

export default function PokemonList() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPokemon = async () => {
      try {
        const pokemon = await fetchPokemonList(20);
        setPokemonList(pokemon);
      } catch (error) {
        console.error("Failed to load Pokemon:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPokemon();
  }, []);

  return (
    <>
      {/* Loading Indicator */}
      {loading && (
        <div className="mt-8 text-white text-xl">
          Loading Pokemon...
        </div>
      )}

      {/* Pokemon Cards */}
      {!loading && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
          {pokemonList.map((pokemon) => (
            <PokemonCard key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
    </>
  );
}