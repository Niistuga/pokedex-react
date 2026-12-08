import { Link } from "react-router-dom";
import { useTeamStore } from "../stores/useTeamStore";

export function TeamPage() {
  const team = useTeamStore((state) => state.team);
  const removePokemon = useTeamStore((state) => state.removePokemon);

  return (
    <div>
      <h1>Mon équipe ({team.length}/6)</h1>
      {team.length === 0 ? (
        <p>Votre équipe est vide.</p>
      ) : (
        <div className="grid">
          {team.map((pokemon) => (
            <div key={pokemon.id} className="card">
              <Link
                to={`/pokemon/${pokemon.name}`}
                style={{ textAlign: "center" }}
              >
                <img
                  src={pokemon.image}
                  alt={pokemon.name}
                  width="96"
                  height="96"
                />
                <p>#{String(pokemon.id).padStart(3, "0")}</p>
                <strong style={{ textTransform: "capitalize" }}>
                  {pokemon.name}
                </strong>
              </Link>
              <button onClick={() => removePokemon(pokemon.id)}>Retirer</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
