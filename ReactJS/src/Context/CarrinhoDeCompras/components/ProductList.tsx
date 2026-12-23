import { useCart } from "../hooks/useCart";

const formatPrice = (price: number) =>
    new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(price);

function ProductList() {
    const { products, cart, addToCart } = useCart();

    return (
        <section aria-label="Lista de produtos">
            <h2>Produtos</h2>
            {products.length === 0 ? (
                <p>Nenhum produto cadastrado.</p>
            ) : (
                <ul>
                    {products.map((product) => {
                        const cartItem = cart.find(
                            (item) => item.product.id === product.id
                        );
                        const remainingStock =
                            product.estoque - (cartItem?.quantity ?? 0);

                        return (
                            <li key={product.id}>
                                <h3>{product.nome_do_produto}</h3>
                                <p>Preço: {formatPrice(product.preco_do_produto)}</p>
                                <p>
                                    {remainingStock > 0
                                        ? `Estoque disponível: ${remainingStock} unidade(s)`
                                        : product.estoque === 0
                                          ? "Produto esgotado"
                                          : "Limite de estoque atingido no carrinho"}
                                </p>
                                <button
                                    type="button"
                                    disabled={remainingStock <= 0}
                                    onClick={() => addToCart(product)}
                                >
                                    {remainingStock > 0
                                        ? "Adicionar ao carrinho"
                                        : "Indisponível"}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}

export default ProductList;
