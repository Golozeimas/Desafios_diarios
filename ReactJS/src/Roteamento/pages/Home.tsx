import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="rt-hero">
      <span className="rt-hero-badge">Catálogo React Router</span>
      <h1 className="rt-page-title">Página inicial</h1>
      <p className="rt-page-subtitle">
        Bem-vindo ao sistema de produtos! Explore os itens disponíveis e veja os
        detalhes de cada produto.
      </p>

      <div className="rt-hero-actions">
        <Link to="/products" className="rt-btn rt-btn-primary">
          Ver produtos
        </Link>
        <Link to="/about" className="rt-btn rt-btn-secondary">
          Sobre o projeto
        </Link>
      </div>
    </section>
  );
}
