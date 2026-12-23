import { use, useState } from "react";

function FiltroFrontEnd(){    

const [products, setProducts] =  useState([
  { id: 1, title: "Notebook", price: 3500 },
  { id: 2, title: "Mouse", price: 80 },
  { id: 3, title: "Teclado", price: 150 },
])

function filtroDosProdutos(){
    setProducts(products.filter((item)=> item.id === 3))
}


return(
    <div>
        {products.map((product)=>{
            return <div>
                <p>{product.id}</p>
                <p>{product.price}</p>
                <p>{product.title}</p>
            </div>
        })}
        <button onClick={()=> filtroDosProdutos()}> Filtrar </button>
    </div>
)

}

export default FiltroFrontEnd