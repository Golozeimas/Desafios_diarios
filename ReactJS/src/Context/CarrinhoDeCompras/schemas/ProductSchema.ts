import z from "zod";


export const ProductSchema = z.object({
    id: z.uuid(),
    nome_do_produto: z.string().min(5).nonempty("Não pode ser vazio!"),
    preco_do_produto: z.number().min(0, "Não pode ser abaixo de zero!").nonnegative(),
    estoque: z.number().nonnegative("Não pode ser negativo!").min(0)
})
