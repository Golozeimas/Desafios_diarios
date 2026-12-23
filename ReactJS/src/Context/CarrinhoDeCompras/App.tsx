import { CartProvider } from "./contexts/CartContext";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
    return (
        <CartProvider>
            <div>
                <Header />
                <main>
                    <ProductForm />
                    <ProductList />
                    <Cart />
                </main>
            </div>
        </CartProvider>
    );
}

export default App;
