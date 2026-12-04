import { useCart } from "../hooks/useCart";

const formatPrice = (price: number) =>
    new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(price);

function Header() {
    const { totalItems, totalPrice } = useCart();

    return (
        <header>
            <h1>Loja &amp; Carrinho de Compras</h1>
            <div aria-label="Resumo do carrinho">
                <span>Itens no carrinho: {totalItems}</span>
                {" | "}
                <span>Total: {formatPrice(totalPrice)}</span>
            </div>
        </header>
    );
}

export default Header;
