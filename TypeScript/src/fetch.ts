
const API_URL = "https://jsonplaceholder.typicode.com/users";
let lista_de_usuarios: string[] = []

interface UserProps{
    name: string,
    email: string,
    address:{
        city: string
    },
    company: {
        name: string
    }
}

async function buscarUsuarios() {
  try {
    const response = await fetch(API_URL)

    if(!response.ok){
        throw new Error('Erro na API: ' + response.status)
    }
    
    const data: UserProps[] = await response.json()

    data.map((item)=>{
        console.log(`Nome: ${item.name} \nEmail: ${item.email} \nCidade: ${item['address'].city}\nEmpresa: ${item['company'].name} \n`)
    })

  } catch (error) {
    console.error('Erro na API: ' + error)
  } finally {
    console.log('Finalizando a aplicação de consumo da API')
  }
}

async function buscarUsuario(id:number) {
    try{
    const response = await fetch(API_URL+`/${id}`)

    if(!response.ok){
        throw new Error('Erro na API' + response)
    }

    const data: UserProps[] = await response.json()
    
    console.log(data)

    }catch(error){

    }finally{

    }
}   

buscarUsuario(2)