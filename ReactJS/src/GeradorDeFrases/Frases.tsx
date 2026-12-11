import { useState } from "react";
import "./frases.css";
import logoImg from "./imgs/logo.png";

export default function Frases() {
    interface MensagemProps{
        id: number,
        nome: string,
        frases: string[]
    }

    const mensagens: MensagemProps[] = [
    { 
    id: 1,
    nome: "bomdia",
    frases: [
      "Bom dia! Que hoje seja um dia de grandes conquistas.",
      "Bom dia! Que não faltem motivos para sorrir.",
      "Que seu dia seja produtivo, leve e cheio de oportunidades.",
      "Bom dia! Cada amanhecer é uma nova oportunidade.",
      "Que hoje seja melhor do que ontem.",
      "Bom dia! Comece o dia com gratidão e determinação.",
      "Que seu dia seja repleto de boas notícias.",
      "Bom dia! Grandes conquistas começam com pequenos passos.",
      "Que a felicidade acompanhe você durante todo o dia.",
      "Bom dia! Aproveite cada oportunidade que surgir.",
      "Que hoje você encontre motivos para acreditar ainda mais.",
      "Bom dia! Faça deste dia uma nova história.",
      "Que seu dia seja iluminado e cheio de realizações.",
      "Bom dia! Acredite no potencial de um novo começo.",
      "Que hoje seja um dia de paz, sucesso e aprendizado."
    ]
    },
    {
    id: 2,
    nome: "motivacao",
    frases: [
      "A disciplina leva você a lugares onde a motivação não consegue.",
      "O sucesso é construído um dia de cada vez.",
      "Seja melhor do que você foi ontem.",
      "Pequenos progressos também são progressos.",
      "Não espere oportunidades, esteja preparado para criá-las.",
      "A consistência transforma esforços em resultados.",
      "O importante não é a velocidade, mas a direção.",
      "Todo desafio é uma oportunidade de crescimento.",
      "A determinação de hoje constrói o sucesso de amanhã.",
      "Não tenha medo de começar novamente.",
      "Seu futuro depende das decisões que você toma hoje.",
      "Transforme dificuldades em aprendizado.",
      "A excelência é resultado da prática constante.",
      "Grandes resultados exigem paciência e dedicação.",
      "Faça o que precisa ser feito, mesmo quando não estiver motivado."
    ]
    }
    ];

    const [choice, setChoice] = useState('')
    const [frase, setFrase] = useState('')

    function gerarFrases(){
        if(choice === "bomdia"){
            const lista_de_frases = mensagens[0].frases
            const index = Math.floor(Math.random() * lista_de_frases.length)
            const frase_sorteada = lista_de_frases[index]
            setFrase(frase_sorteada)
        }else{

            const lista_de_frases = mensagens[1].frases
            const index = Math.floor(Math.random() * lista_de_frases.length)
            const frase_sorteada = lista_de_frases[index]
            setFrase(frase_sorteada)

        }
    
    }

    return (
        <div className="frases-page">
            <div className="frases-card">
                <img className="frases-logo" src={logoImg} alt="Logo do Gerador de Frases" />

                <h2 className="frases-title">Categorias</h2>

                <section className="frases-category-area">
                    <button onClick={()=> setChoice("motivacao")} type="button" className="frases-category-button active">
                        Motivação
                    </button>
                    <button onClick={()=> setChoice("bomdia")} type="button" className="frases-category-button">
                        Bom dia
                    </button>
                </section>

                <button onClick={gerarFrases} type="button" className="frases-button">
                    Gerar frase
                </button>

                {frase && <div>
                    <h1>{frase}</h1></div>}
            </div>
        </div>
    );
}
