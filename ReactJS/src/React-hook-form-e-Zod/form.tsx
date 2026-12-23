import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import "./form.css";

const schema = z.object({
    name: z.string()
        .trim()
        .min(3, "Nome é muito curto!"),

    description: z.string()
        .trim()
        .min(10, "Descrição muito pequena"),

    price: z.number()
        .positive("O preço deve ser maior que zero"),

    stock: z.number()
        .int("O estoque deve ser um número inteiro")
        .nonnegative("O estoque não pode ser negativo"),

    category: z.string()
        .trim()
        .min(1, "Categoria obrigatória")
});

type Product = z.infer<typeof schema>;

function FormHookZod() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<Product>({
        resolver: zodResolver(schema)
    });

    function onSubmit(data: Product) {
        console.log(data);
        reset();
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <input
                placeholder="Nome do produto"
                {...register("name")}
            />
            <p>{errors.name?.message}</p>

            <input
                placeholder="Descrição do produto"
                {...register("description")}
            />
            <p>{errors.description?.message}</p>

            <input
                type="number"
                step="0.01"
                placeholder="Preço"
                {...register("price", {
                    valueAsNumber: true
                })}
            />
            <p>{errors.price?.message}</p>

            <input
                type="number"
                placeholder="Quantidade em estoque"
                {...register("stock", {
                    valueAsNumber: true
                })}
            />
            <p>{errors.stock?.message}</p>

            <input
                placeholder="Categoria"
                {...register("category")}
            />
            <p>{errors.category?.message}</p>

            <button type="submit">
                Cadastrar Produto
            </button>
        </form>
    );
}

export default FormHookZod;