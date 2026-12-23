import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";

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

function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  async function loadProducts() {
    try {
      setLoading(true);

      const response = await axios.get<ProductsResponse>(
        "https://dummyjson.com/products?delay=2000"
      );

      setProducts(response.data.products);

      toast.success("Produtos carregados com sucesso!");
    } catch (error) {
      toast.error("Não foi possível carregar os produtos.");

      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button onClick={loadProducts} disabled={loading}>
        {loading ? "Carregando..." : "Buscar produtos"}
      </button>

      {products.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>US$ {product.price}</p>
        </div>
      ))}
    </div>
  );
}

export default Products;