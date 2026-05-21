import { Pokemon } from "../types/pokemon";

const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2/pokemon";

/**
 * Fetches a Pokemon by its ID from the PokeAPI
 * @param id - The Pokemon ID (e.g., 1 for Bulbasaur)
 * @returns A Promise resolving to a Pokemon object
 */
export async function fetchPokemonById(id: number): Promise<Pokemon> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}/${id}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    console.log("=== Fetched Pokemon Data ===");
    console.log("Raw API Response:", data);
    
    const pokemon: Pokemon = {
      id: `#${String(data.id).padStart(3, '0')}`,
      name: data.name,
      types: data.types.map((t: { type: { name: string } }) => 
        t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1)
      ),
      image: data.sprites.other['official-artwork'].front_default || 
             data.sprites.front_default ||
             `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${data.id}.png`,
    };
    
    console.log("Processed Pokemon:", pokemon);
    console.log("==========================");
    
    return pokemon;
  } catch (error) {
    console.error("Error fetching Pokemon:", error);
    throw error;
  }
}

/**
 * Fetches the first Pokemon (Bulbasaur) from the PokeAPI
 * @returns A Promise resolving to a Pokemon object
 */
export async function fetchFirstPokemon(): Promise<Pokemon> {
  return fetchPokemonById(1);
}

/**
 * Fetches a list of Pokemon from the PokeAPI
 * @param limit - Number of Pokemon to fetch (default: 20)
 * @returns A Promise resolving to an array of Pokemon objects
 */
export async function fetchPokemonList(limit: number = 20): Promise<Pokemon[]> {
  try {
    const response = await fetch(`${POKEAPI_BASE_URL}?limit=${limit}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Fetch details for each Pokemon in parallel
    const pokemonDetails = await Promise.all(
      data.results.map(async (pokemon: { name: string; url: string }) => {
        // Extract Pokemon ID from URL
        const urlParts = pokemon.url.split('/').filter(Boolean);
        const id = parseInt(urlParts[urlParts.length - 1]);
        return fetchPokemonById(id);
      })
    );
    
    return pokemonDetails;
  } catch (error) {
    console.error("Error fetching Pokemon list:", error);
    throw error;
  }
}
