interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

import axios from "axios";
import { useEffect, useState } from "react";

const LIMIT = 10;

function Pagination() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const totalPages = Math.ceil(total / LIMIT);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get<ProductsResponse>(
          "https://dummyjson.com/products",
          {
            params: {
              limit: LIMIT,
              skip: (page - 1) * LIMIT,
            },
            signal: controller.signal,
          }
        );

        setProducts(response.data.products);
        setTotal(response.data.total);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError("Erro ao carregar produtos.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [page]);

  return (
    <div>
      <h1>Produtos</h1>

      {loading ? (
        <p>Carregando...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        products.map((product) => (
          <div key={product.id}>
            <h3>{product.title}</h3>
            <p>US$ {product.price}</p>
          </div>
        ))
      )}

      <button
        disabled={page <= 1 || loading}
        onClick={() => setPage((prev) => prev - 1)}
      >
        Anterior
      </button>

      <span>
        Página {page} de {totalPages}
      </span>

      <button
        disabled={page >= totalPages || loading}
        onClick={() => setPage((prev) => prev + 1)}
      >
        Próxima
      </button>
    </div>
  );
}

export default Pagination;