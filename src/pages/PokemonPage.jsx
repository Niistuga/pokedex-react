import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchPokemonDetail, getPokemonImageUrl } from "../api";
import { useTeamStore } from "../stores/useTeamStore";

export function PokemonPage() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const team = useTeamStore((state) => state.team);
  const addPokemon = useTeamStore((state) => state.addPokemon);
  const removePokemon = useTeamStore((state) => state.removePokemon);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setNotFound(false);

    fetchPokemonDetail(name)
      .then((data) => setPokemon(data))
      .catch((err) => {
        if (err.code === 404) {
          setNotFound(true);
        } else {
          setError(err);
        }
      })
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) return <p>Chargement...</p>;
  if (notFound) {
    return (
      <div>
        <p>Ce Pokémon n&apos;existe pas.</p>
        <Link to="/">Retour à la liste</Link>
      </div>
    );
  }
  if (error) return <p>Erreur lors du chargement du Pokémon.</p>;

  const formattedId = `#${String(pokemon.id).padStart(3, "0")}`;
  const isInTeam = team.some((p) => p.id === pokemon.id);
  const isTeamFull = team.length >= 6;

  const handleToggleTeam = () => {
    if (isInTeam) {
      removePokemon(pokemon.id);
    } else {
      addPokemon({
        id: pokemon.id,
        name: pokemon.name,
        image: getPokemonImageUrl(pokemon.id),
      });
    }
  };

  return (
    <div>
      <Link to="/">Retour à la liste</Link>
      <div style={{ marginTop: "1rem" }}>
        <img
          src={getPokemonImageUrl(pokemon.id)}
          alt={pokemon.name}
          width="150"
          height="150"
        />
        <p>{formattedId}</p>
        <h1 style={{ textTransform: "capitalize" }}>{pokemon.name}</h1>

        <button onClick={handleToggleTeam} disabled={!isInTeam && isTeamFull}>
          {isInTeam
            ? "Retirer de l'équipe"
            : isTeamFull
              ? "Équipe complète"
              : "Ajouter à l'équipe"}
        </button>

        <ul>
          <li>
            <strong>Types :</strong>{" "}
            {pokemon.types.map((t) => t.type.name).join(", ")}
          </li>
          <li>
            <strong>Taille :</strong> {pokemon.height / 10} m
          </li>
          <li>
            <strong>Poids :</strong> {pokemon.weight / 10} kg
          </li>
        </ul>

        <h2>Statistiques</h2>
        <ul>
          {pokemon.stats.map((s) => (
            <li key={s.stat.name}>
              {s.stat.name} : {s.base_stat}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
