import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function Products() {
  const navigate = useNavigate();

  return (
    <section>
      <div className="rt-page-header">
        <h1 className="rt-page-title">Produtos</h1>
        <p className="rt-page-subtitle">
          Selecione um produto para conferir a descrição completa.
        </p>
      </div>

      <div className="rt-products-grid">
        {products.map((product) => (
          <article key={product.id} className="rt-product-card">
            <h2 className="rt-product-title">{product.name}</h2>
            <p className="rt-product-desc">{product.description}</p>
            <p className="rt-product-price">
              {product.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>

            <button
              type="button"
              className="rt-btn rt-btn-primary"
              onClick={() => navigate(`${product.id}`)}
            >
              Ver detalhes
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
