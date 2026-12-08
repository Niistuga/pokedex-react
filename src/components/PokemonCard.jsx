import { Link } from "react-router-dom";

export function PokemonCard({ pokemon }) {
  const formattedId = `#${String(pokemon.id).padStart(3, "0")}`;

  return (
    <Link to={`/pokemon/${pokemon.name}`} className="card">
      <img src={pokemon.image} alt={pokemon.name} width="96" height="96" />
      <span>{formattedId}</span>
      <strong style={{ textTransform: "capitalize" }}>{pokemon.name}</strong>
    </Link>
  );
}
