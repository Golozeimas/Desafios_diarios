import { useForm } from 'react-hook-form'
import './hook-form-configs.css'

interface FormDataProps{
    name: string,
    email: string,
    password: string
}

function Form(){

    const{ register, 
        handleSubmit, 
        formState: {errors}, 
        reset,
    } = useForm<FormDataProps>({ /* inicia a gerenciação dos formulários */
        defaultValues: {
            name: "",
            email: "",
            password: ""
        },
    });

    function onSubmit(data: FormDataProps){
        console.log('Formulário válidado!')
        console.log(data)
        reset() /* redefine os campos dos formulários */
    }


    /* Valida e gerencia a submissão, faz o mesmo que o e.eventDefault() */
    return(
        <form onSubmit={handleSubmit(onSubmit)}> 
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

            
            {errors.name && <p>{errors.name.message}</p>}
            

            <input 
            placeholder='Email'
            {...register("email", {
                required: "O email é obrigatório",
                minLength:{
                    value: 10,
                    message: "Email muito curto!"
                },
                pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Digite um endereço de e-mail válido",
                }
            })}
            />

            {errors.email && <p>{errors.email.message}</p>}
            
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

export default Form