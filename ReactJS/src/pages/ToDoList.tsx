import { useState } from "react"

export default function ToDoList(){

    const [task, setTask] = useState('')
    const [listTask, setListTask] = useState([])
    
    function HandleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault()
        setListTask([...listTask, task])
        setTask('') 
    }

    function HandleEdit(task: string){
        console.log(task)
    }


    
    return(
        <div>
            <h1>To Do List</h1>
            
            <form onSubmit={HandleSubmit}>
                <input 
                type="text" 
                value={task} 
                onChange={(e)=>setTask(e.target.value)} 
            />
            
            <button type="submit">Adicionar</button>
            </form>
            
            <ol>
                {listTask.map((task, index) => (
                    <li key={index}>
                        {task}
                        <button onClick={() => HandleEdit(task)}>
                            editar
                        </button>
                    </li>
                ))}
            </ol>
        
        </div>
    )
}