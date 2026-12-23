import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="rt-state">
      <p className="rt-state-code">404</p>
      <h1 className="rt-state-title">Página não encontrada!</h1>
      <p className="rt-state-text">
        O endereço acessado não existe ou foi movido.
      </p>

      <Link to="/" className="rt-btn rt-btn-primary">
        Voltar para Home
      </Link>
    </section>
  );
}
