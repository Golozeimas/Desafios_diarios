import { useEffect, useState } from "react"
import axios from 'axios'

function PegandoUsuarios(){
    
    const[users, setUser] = useState([])
    useEffect(()=>{
        async function getUsers(){
            const response = await axios.get(
                "https://jsonplaceholder.typicode.com/users"
            );
         setUser(response.data)
        }

        getUsers()
    
    }, [])

    return(
        <div>
            <p>{users.map((item)=> item.name + '\n')}</p>
        </div>
        )


}

export default PegandoUsuarios;