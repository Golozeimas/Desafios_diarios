/*
useEffect(() => {
  const controller = new AbortController();

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");

      const endpoint = category
        ? `/products/category/${encodeURIComponent(category)}`
        : "/products";

      const response = await axios.get<ProductsResponse>(
        `https://dummyjson.com${endpoint}`,
        {
          params: { limit: 0 },
          signal: controller.signal,
        }
      );

      setProducts(response.data.products);
    } catch (error) {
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
}, [category]);

*/