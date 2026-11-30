import { useForm } from 'react-hook-form'

interface FormDataProps{
    name: string,
    password: string
}

function hookForm(){

    const{ register, 
        handleSubmit, 
        formState: {errors}, 
        reset,
    } = useForm<FormDataProps>({ // inicia a gerenciação dos formulários
        defaultValues: {
            name: "",
            password: ""
        },
    });

    function onSubmit(data: FormDataProps){
        console.log('Formulário válidado!')
        console.log(data)
        reset() // redefine os campos dos formulários
    }

    return(
        <form onSubmit={handleSubmit(onSubmit)}> // Valida e gerencia a submissão, faz o mesmo que o e.eventDefault()
            <input 
            placeholder="Nome do usuário"
            {...register("name", { // register, inicia o campo, e coloca validações
                required: "O Nome é obrigatório!",
                minLength:{
                    value:5,
                    message: "O minimo de caracteres é 5 para o campo do nome"
                }
            })}
            />

            {errors.name && <p>{errors.name.message}</p>} // pega os erros e mostra embaixo do campo, é dinâmico

            <input 
            placeholder="Senha"
            {...register("password", {
                required: "A senha é obrigatória!",
                minLength:{
                    value:8,
                    message: "O minimo para a senha é de 8 caracteres"
                }
            })}
            />

            {errors.password && <p>{errors.password.message}</p>}
            
            <button type='submit'> Cadastrar </button>
        </form>
    )

}

export default hookForm