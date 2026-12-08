import { useEffect, useState } from "react";
import { fetchPokemonList } from "../api";
import { PokemonCard } from "../components/PokemonCard";

export function HomePage() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchPokemonList()
      .then((data) => setPokemons(data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur lors du chargement des Pokémon.</p>;

  return (
    <div>
      <h1>Pokédex</h1>
      <div className="grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </div>
    </div>
  );
}
