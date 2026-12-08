import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div>
      <h1>Page introuvable</h1>
      <Link to="/">Retour à la liste</Link>
    </div>
  );
}
