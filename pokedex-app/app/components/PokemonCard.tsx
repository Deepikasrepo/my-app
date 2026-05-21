import { Pokemon } from "../types/pokemon";
import Image from "next/image";

// Type color mapping for Pokemon types
const typeColors: { [key: string]: string } = {
  Grass: "bg-green-500",
  Poison: "bg-purple-500",
  Fire: "bg-orange-500",
  Water: "bg-blue-500",
  Electric: "bg-yellow-500",
  Ice: "bg-cyan-500",
  Fighting: "bg-red-700",
  Psychic: "bg-pink-500",
  Normal: "bg-gray-500",
  Flying: "bg-indigo-500",
  Bug: "bg-lime-600",
};

const getTypeColor = (type: string): string => {
  return typeColors[type] || "bg-gray-500";
};

interface PokemonCardProps {
  pokemon: Pokemon;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
      {/* Pokemon Image - Responsive based on screen size */}
      <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-36 lg:h-36 mb-4 relative">
        <Image
          src={pokemon.image}
          alt={pokemon.name}
          fill
          className="object-contain"
          sizes="(max-width: 640px) 6rem, (max-width: 768px) 7rem, (max-width: 1024px) 8rem, 9rem"
        />
      </div>

      {/* Pokemon ID */}
      <p className="text-gray-500 font-semibold text-sm mb-1">{pokemon.id}</p>

      {/* Pokemon Name */}
      <h3 className="text-xl font-bold text-gray-800 capitalize mb-3">
        {pokemon.name}
      </h3>

      {/* Type Badges */}
      <div className="flex gap-2">
        {pokemon.types.map((type) => (
          <span
            key={type}
            className={`${getTypeColor(type)} text-white px-3 py-1 rounded-full text-sm font-medium`}
          >
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}