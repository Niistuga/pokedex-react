const API_URL = import.meta.env.VITE_API_URL;

export function getPokemonImageUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export async function fetchPokemonList() {
  const response = await fetch(`${API_URL}/pokemon?limit=151`);
  if (!response.ok) {
    throw new Error("Erreur lors du chargement de la liste");
  }
  const data = await response.json();

  return data.results.map((pokemon) => {
    const parts = pokemon.url.split("/").filter(Boolean);
    const id = Number(parts[parts.length - 1]);
    return {
      id,
      name: pokemon.name,
      image: getPokemonImageUrl(id),
    };
  });
}

export async function fetchPokemonDetail(name) {
  const response = await fetch(`${API_URL}/pokemon/${name}`);
  if (response.status === 404) {
    const error = new Error("NotFound");
    error.code = 404;
    throw error;
  }
  if (!response.ok) {
    throw new Error("Erreur lors du chargement du Pokémon");
  }
  return response.json();
}
