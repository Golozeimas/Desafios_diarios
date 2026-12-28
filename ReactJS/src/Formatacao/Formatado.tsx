import { useState } from "react";
import {
  formataData,
  formataEmPorcentagem,
  formataEmReais,
  formataEstoque,
  formataID,
  precoDescontado,
} from "./utils/formatter";
import "./Formatado.css";

interface ProductsProps {
  id: number;
  name: string;
  price: number;
  discount: number;
  stock: number;
  createdAt: string;
}

const initialProducts: ProductsProps[] = [
  {
    id: 1,
    name: "Notebook",
    price: 3599.9,
    discount: 0.15,
    stock: 1200,
    createdAt: "2026-12-10T12:00:00Z",
  },
  {
    id: 2,
    name: "Mouse",
    price: 89.99,
    discount: 0.1,
    stock: 2500,
    createdAt: "2026-11-15T12:00:00Z",
  },
  {
    id: 3,
    name: "Teclado",
    price: 249.9,
    discount: 0.2,
    stock: 500,
    createdAt: "2026-10-20T12:00:00Z",
  },
];

export default function Formatado() {
  const [produtos] = useState<ProductsProps[]>(initialProducts);

  return (
    <main className="fmt-page">
      <div className="fmt-container">
        <header className="fmt-header">
          <h1 className="fmt-title">Produtos Formatados</h1>
          <p className="fmt-subtitle">
            Exibição de ID, preço, desconto, estoque e data usando{" "}
            <code>Intl</code>.
          </p>
        </header>

        <section className="fmt-grid">
          {produtos.map((produto) => {
            const finalPrice = precoDescontado(produto.price, produto.discount);

            return (
              <article key={produto.id} className="fmt-card">
                <div className="fmt-card-top">
                  <span className="fmt-id">#{formataID(produto.id)}</span>
                  <span className="fmt-discount">
                    -{formataEmPorcentagem(produto.discount)}
                  </span>
                </div>

                <h2 className="fmt-name">{produto.name}</h2>

                <div className="fmt-prices">
                  <span className="fmt-price-final">
                    {formataEmReais(finalPrice)}
                  </span>
                  <span className="fmt-price-original">
                    {formataEmReais(produto.price)}
                  </span>
                </div>

                <div className="fmt-meta">
                  <span>Estoque: {formataEstoque(produto.stock)} un.</span>
                  <span>{formataData(new Date(produto.createdAt))}</span>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
