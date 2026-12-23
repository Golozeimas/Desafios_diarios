import { createContext, useState, type ReactNode } from "react";
import type { Product } from "../types/Product";
import type { CartItem } from "../types/CartItem";

const initialProducts: Product[] = [
    {
        id: "550e8400-e29b-41d4-a716-446655440001",
        nome_do_produto: "Teclado Mecânico RGB",
        preco_do_produto: 299.9,
        estoque: 12,
    },
    {
        id: "550e8400-e29b-41d4-a716-446655440002",
        nome_do_produto: "Mouse Gamer Sem Fio",
        preco_do_produto: 189.5,
        estoque: 8,
    },
    {
        id: "550e8400-e29b-41d4-a716-446655440003",
        nome_do_produto: "Monitor 27 Polegadas Full HD",
        preco_do_produto: 1249.0,
        estoque: 5,
    },
    {
        id: "550e8400-e29b-41d4-a716-446655440004",
        nome_do_produto: "Headset Surround 7.1",
        preco_do_produto: 249.9,
        estoque: 0,
    },
    {
        id: "550e8400-e29b-41d4-a716-446655440005",
        nome_do_produto: "Webcam Full HD 1080p",
        preco_do_produto: 320.0,
        estoque: 15,
    },
];

export interface CartContextType {
    products: Product[];
    cart: CartItem[];
    totalItems: number;
    totalPrice: number;
    addProduct: (product: Product) => void;
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
    children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [cart, setCart] = useState<CartItem[]>([]);

    function addProduct(product: Product) {
        setProducts((prev) => [product, ...prev]);
    }

    function addToCart(product: Product) {
        if (product.estoque <= 0) return;

        setCart((prev) => {
            const existing = prev.find((item) => item.product.id === product.id);
            if (existing) {
                if (existing.quantity >= product.estoque) {
                    return prev;
                }
                return prev.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { product, quantity: 1 }];
        });
    }

    function removeFromCart(productId: string) {
        setCart((prev) => prev.filter((item) => item.product.id !== productId));
    }

    function updateQuantity(productId: string, quantity: number) {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setCart((prev) =>
            prev.map((item) => {
                if (item.product.id !== productId) return item;
                const clampedQuantity = Math.min(quantity, item.product.estoque);
                return { ...item, quantity: clampedQuantity };
            })
        );
    }

    function clearCart() {
        setCart([]);
    }

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cart.reduce(
        (acc, item) => acc + item.product.preco_do_produto * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                products,
                cart,
                totalItems,
                totalPrice,
                addProduct,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}
