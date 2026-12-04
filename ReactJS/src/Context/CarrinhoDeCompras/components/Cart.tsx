import { useCart } from "../hooks/useCart";

const formatPrice = (price: number) =>
    new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(price);

function Cart() {
    const { cart, totalItems, totalPrice, updateQuantity, removeFromCart, clearCart } =
        useCart();

    return (
        <aside aria-label="Carrinho de compras">
            <h2>Carrinho ({totalItems})</h2>

            {cart.length === 0 ? (
                <p>Seu carrinho está vazio.</p>
            ) : (
                <>
                    <ul>
                        {cart.map(({ product, quantity }) => (
                            <li key={product.id}>
                                <h3>{product.nome_do_produto}</h3>
                                <p>
                                    Unitário: {formatPrice(product.preco_do_produto)} | Subtotal:{" "}
                                    {formatPrice(product.preco_do_produto * quantity)}
                                </p>
                                <div>
                                    <button
                                        type="button"
                                        aria-label={`Diminuir quantidade de ${product.nome_do_produto}`}
                                        onClick={() => updateQuantity(product.id, quantity - 1)}
                                    >
                                        -
                                    </button>
                                    <span> {quantity} </span>
                                    <button
                                        type="button"
                                        aria-label={`Aumentar quantidade de ${product.nome_do_produto}`}
                                        disabled={quantity >= product.estoque}
                                        onClick={() => updateQuantity(product.id, quantity + 1)}
                                    >
                                        +
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => removeFromCart(product.id)}
                                    >
                                        Remover
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>

                    <div>
                        <p>
                            <strong>Total: {formatPrice(totalPrice)}</strong>
                        </p>
                        <button type="button" onClick={clearCart}>
                            Limpar carrinho
                        </button>
                    </div>
                </>
            )}
        </aside>
    );
}

export default Cart;
