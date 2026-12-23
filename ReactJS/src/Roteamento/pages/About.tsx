export default function About() {
  return (
    <section className="rt-card">
      <div className="rt-page-header">
        <h1 className="rt-page-title">Sobre</h1>
        <p className="rt-page-subtitle">
          Sistema desenvolvido para praticar React Router DOM.
        </p>
      </div>

      <p className="rt-about-text">
        Este projeto demonstra navegação entre páginas, layout compartilhado com{" "}
        <code>Outlet</code>, rotas dinâmicas com parâmetros (<code>:id</code>) e
        tratamento de páginas não encontradas.
      </p>

      <div className="rt-about-tags">
        <span className="rt-tag">React 19</span>
        <span className="rt-tag">TypeScript</span>
        <span className="rt-tag">React Router DOM v7</span>
      </div>
    </section>
  );
}
