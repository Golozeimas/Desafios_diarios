import { useRef, useState } from "react"

export default function UsoDoRef(){

    const [busca, setBusca] = useState<string>('')

    const inputRef = useRef<HTMLInputElement>(null)

    const counter = useRef<number>(0)

    function focusOnInput(){
        inputRef.current?.focus()     
    }

    function clearInputAndFocus(){
        setBusca('')
        counter.current += 1
        console.log(counter.current)
        inputRef.current?.focus()
    }

    return(
        <div>

        <input 
        type="text" 
        value={busca}
        onChange={(e)=> setBusca(e.target.value)}
        ref={inputRef}
        />

        <br />

        <button onClick={focusOnInput}>
            Focar no input
        </button>
        <br />
        
        <button onClick={clearInputAndFocus}>
            Limpar e focar
        </button>
        
        </div>
    )
}