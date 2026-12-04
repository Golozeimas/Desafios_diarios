import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProductSchema } from "../schemas/ProductSchema";
import type { Product } from "../types/Product";
import { useCart } from "../hooks/useCart";

const createDefaultValues = (): Product => ({
    id: crypto.randomUUID(),
    nome_do_produto: "",
    preco_do_produto: 0,
    estoque: 0,
});

function ProductForm() {
    const { addProduct } = useCart();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<Product>({
        resolver: zodResolver(ProductSchema),
        defaultValues: createDefaultValues(),
    });

    function onSubmit(data: Product) {
        addProduct(data);
        reset(createDefaultValues());
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <h2>Cadastrar Produto</h2>

            <div>
                <label htmlFor="nome_do_produto">Nome do produto</label>
                <input
                    id="nome_do_produto"
                    type="text"
                    placeholder="Ex: Teclado Mecânico"
                    {...register("nome_do_produto")}
                />
                {errors.nome_do_produto && (
                    <span role="alert">{errors.nome_do_produto.message}</span>
                )}
            </div>

            <div>
                <label htmlFor="preco_do_produto">Preço (R$)</label>
                <input
                    id="preco_do_produto"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="0.00"
                    {...register("preco_do_produto", { valueAsNumber: true })}
                />
                {errors.preco_do_produto && (
                    <span role="alert">{errors.preco_do_produto.message}</span>
                )}
            </div>

            <div>
                <label htmlFor="estoque">Estoque</label>
                <input
                    id="estoque"
                    type="number"
                    min="0"
                    placeholder="0"
                    {...register("estoque", { valueAsNumber: true })}
                />
                {errors.estoque && (
                    <span role="alert">{errors.estoque.message}</span>
                )}
            </div>

            <button type="submit" disabled={isSubmitting}>
                Adicionar produto
            </button>
        </form>
    );
}

export default ProductForm;