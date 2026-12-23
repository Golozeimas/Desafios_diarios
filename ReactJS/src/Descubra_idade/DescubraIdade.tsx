import { useState } from 'react';
import { useForm } from 'react-hook-form';
import './DescubraIdade.css';

type FormProps = {
    nome: string;
    nascimento: number;
};

function DescubraIdade() {
    const ANO_ATUAL = new Date().getFullYear();
    const [nome, setNome] = useState("");
    const [idadeDescoberta, setIdadeDescoberta] = useState(0);
    const [descoberta, setDescorbeta] = useState(false);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<FormProps>({
        defaultValues: {
            nome: "",
            nascimento: undefined
        }
    });

    function onSubmit(data: FormProps) {
        const idade_descoberta = ANO_ATUAL - data.nascimento;
        setNome(data.nome.trim());
        setIdadeDescoberta(idade_descoberta);
        setDescorbeta(true);
        reset();
    }

    return (
        <div className="idade-container">
            <header className="idade-header">
                <h1 className="idade-title">Descubra sua idade!</h1>
                <p className="idade-subtitle">
                    Informe seu nome e o ano em que você nasceu
                </p>
            </header>

            <form className="idade-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="idade-field">
                    <label className="idade-label" htmlFor="nome">
                        Digite seu nome
                    </label>
                    <input
                        id="nome"
                        type="text"
                        placeholder="Ex: Maria Silva"
                        className={`idade-input ${errors.nome ? 'idade-input--error' : ''}`}
                        aria-invalid={Boolean(errors.nome)}
                        {...register("nome", {
                            required: "Por favor, informe seu nome.",
                            minLength: {
                                value: 3,
                                message: "O nome deve ter pelo menos 3 caracteres."
                            }
                        })}
                    />
                    {errors.nome && (
                        <span className="idade-error" role="alert">
                            {errors.nome.message}
                        </span>
                    )}
                </div>

                <div className="idade-field">
                    <label className="idade-label" htmlFor="nascimento">
                        Digite seu ano de nascimento
                    </label>
                    <input
                        id="nascimento"
                        type="number"
                        placeholder="Ex: 1998"
                        className={`idade-input ${errors.nascimento ? 'idade-input--error' : ''}`}
                        aria-invalid={Boolean(errors.nascimento)}
                        {...register("nascimento", {
                            valueAsNumber: true,
                            required: "O ano de nascimento é obrigatório.",
                            min: {
                                value: 1950,
                                message: "O ano não pode ser menor que 1950."
                            },
                            max: {
                                value: ANO_ATUAL,
                                message: `O ano não pode ser maior que ${ANO_ATUAL}.`
                            }
                        })}
                    />
                    {errors.nascimento && (
                        <span className="idade-error" role="alert">
                            {errors.nascimento.message}
                        </span>
                    )}
                </div>

                <button className="idade-button" type="submit">
                    Descobrir idade
                </button>
            </form>

            {descoberta && (
                <div className="idade-resultado" role="status" aria-live="polite">
                    <p className="idade-resultado-texto">
                        {nome}, você tem{' '}
                        <span className="idade-resultado-anos">
                            {idadeDescoberta} {idadeDescoberta === 1 ? 'ano' : 'anos'}
                        </span>
                    </p>
                </div>
            )}
        </div>
    );
}

export default DescubraIdade;