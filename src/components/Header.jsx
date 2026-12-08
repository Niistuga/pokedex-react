import { Link } from "react-router-dom";
import { useTeamStore } from "../stores/useTeamStore";

export function Header() {
  const teamCount = useTeamStore((state) => state.team.length);

  return (
    <header>
      <Link to="/">Pokédex</Link>
      <Link to="/equipe">Mon équipe ({teamCount}/6)</Link>
    </header>
  );
}
