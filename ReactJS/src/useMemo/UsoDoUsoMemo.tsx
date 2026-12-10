import { useState, useMemo } from "react";

interface ProductProps {
    id: number;
    name: string;
    price: number;
    category: string;
}

const initialProducts: ProductProps[] = [
    { id: 1, name: "Notebook", price: 3500, category: "Eletrônicos" },
    { id: 2, name: "Mouse", price: 120, category: "Periféricos" },
    { id: 3, name: "Teclado Mecânico", price: 250, category: "Periféricos" },
    { id: 4, name: "Monitor 24", price: 900, category: "Eletrônicos" },
    { id: 5, name: "Headset Gamer", price: 180, category: "Periféricos" },
    { id: 6, name: "Smartphone", price: 2200, category: "Eletrônicos" },
    { id: 7, name: "Cadeira Gamer", price: 850, category: "Móveis" },
    { id: 8, name: "Mesa de Escritório", price: 650, category: "Móveis" },
    { id: 9, name: "Webcam", price: 200, category: "Periféricos" },
    { id: 10, name: "SSD 1TB", price: 450, category: "Hardware" },
    { id: 11, name: "Memória RAM 16GB", price: 320, category: "Hardware" },
    { id: 12, name: "Placa de Vídeo", price: 2800, category: "Hardware" },
    { id: 13, name: "Tablet", price: 1500, category: "Eletrônicos" },
    { id: 14, name: "Mousepad", price: 60, category: "Periféricos" },
    { id: 15, name: "Estante", price: 400, category: "Móveis" },
];

const categories = Array.from(
    new Set(initialProducts.map((product) => product.category))
);

const formatPrice = (price: number) =>
    new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(price);

export default function UsoDoUsoMemo() {
    const [busca, setBusca] = useState<string>("");
    const [category, setCategory] = useState<string>("");
    const [count, setCount] = useState<number>(0);

    const filteredProducts = useMemo(() => {
        console.log("Filtrando produtos...");
        const normalizedSearch = busca.trim().toLowerCase();

        return initialProducts.filter((item) => {
            const matchesName = item.name.toLowerCase().includes(normalizedSearch);
            const matchesCategory = category === "" || item.category === category;
            return matchesName && matchesCategory;
        });
    }, [busca, category]);

    const totalPrice = useMemo(() => {
        console.log("Calculando total...");
        return filteredProducts.reduce((acc, item) => acc + item.price, 0);
    }, [filteredProducts]);

    return (
        <div>
            <h1>Lista de Produtos (useMemo)</h1>

            <div>
                <button type="button" onClick={() => setCount((prev) => prev + 1)}>
                    Contador independente: {count}
                </button>
            </div>

            <div>
                <input
                    placeholder="Busca pelo nome..."
                    type="text"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />

                <select
                    aria-label="Filtrar por categoria"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">Todas as categorias</option>
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

            <p>
                Produtos encontrados: <strong>{filteredProducts.length}</strong> | Total:{" "}
                <strong>{formatPrice(totalPrice)}</strong>
            </p>

            {filteredProducts.length === 0 ? (
                <p>Nenhum produto encontrado.</p>
            ) : (
                <ul>
                    {filteredProducts.map((item) => (
                        <li key={item.id}>
                            {item.name} ({item.category}) - {formatPrice(item.price)}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}