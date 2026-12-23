import axios from "axios";
import { useEffect, useState } from "react";

interface Product {
  id: number;
  title: string;
  price: number;
}

interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

function SearchProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get<ProductResponse>(
          "https://dummyjson.com/products/search",
          {
            params: {
              q: debouncedSearch
            },
            signal: controller.signal
          }
        );

        if (!controller.signal.aborted) {
          setProducts(response.data.products);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError("Erro ao buscar produtos.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [debouncedSearch]);

  return (
    <div>
      <h1>Buscar produtos</h1>

      <input
        type="search"
        placeholder="Pesquisar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (
        <p>Carregando...</p>
      ) : error ? (
        <p>{error}</p>
      ) : products.length === 0 ? (
        <p>Nenhum produto encontrado.</p>
      ) : (
        products.map((product) => (
          <div key={product.id}>
            <h3>{product.title}</h3>
            <p>$ {product.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default SearchProducts;