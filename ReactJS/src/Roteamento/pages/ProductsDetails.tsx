import { useNavigate, useParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <section className="rt-state">
        <span className="rt-state-error">Erro</span>
        <h1 className="rt-state-title">Produto não encontrado!</h1>
        <p className="rt-state-text">
          Não encontramos nenhum produto com o identificador informado.
        </p>
        <button
          type="button"
          className="rt-btn rt-btn-secondary"
          onClick={() => navigate("/products")}
        >
          Voltar para produtos
        </button>
      </section>
    );
  }

  return (
    <section className="rt-detail-card">
      <span className="rt-detail-meta">Produto #{product.id}</span>
      <h1 className="rt-page-title">{product.name}</h1>

      <p className="rt-detail-description">{product.description}</p>
      <p className="rt-detail-price">
        {product.price.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>

      <button
        type="button"
        className="rt-btn rt-btn-secondary"
        onClick={() => navigate(-1)}
      >
        ← Voltar
      </button>
    </section>
  );
}
