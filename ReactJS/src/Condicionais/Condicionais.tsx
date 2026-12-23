import { useState } from "react"
import "./Condicionais.css"

   
interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  promotion: boolean;
}

export default function Condicionais(){

const products: Product[] = [
  {
    id: 1,
    name: "Notebook",
    price: 3500,
    stock: 5,
    promotion: true
  },
  {
    id: 2,
    name: "Mouse",
    price: 80,
    stock: 0,
    promotion: false
  },
  {
    id: 3,
    name: "Teclado",
    price: 150,
    stock: 10,
    promotion: true
  },
  {
    id: 4,
    name: "Monitor",
    price: 900,
    stock: 2,
    promotion: false
  }
];

const [ocultar, setOcultar] = useState(false)

if(products.length === 0){
    return <div className="empty-state"><h1>Nenhum produto encontrado...</h1></div>
}


    return(
        <div className="catalog-container">
        <div className="catalog-header">
        <h1 className="catalog-title">Catálogo de produtos</h1>
        <button className="toggle-price-btn" onClick={()=> setOcultar(!ocultar)}> 
        {ocultar ? "Mostrar Preços": "Ocultar preços"} 
        </button>
        </div>
        <div className="products-grid">
        {
        products.map((item)=>{
            return <div className="product-card" key={item.id}>
                <h1 className="product-name">{item.name}</h1>
                <h2 className="product-price">{ocultar ? "": item.price}</h2>
                <h3 className={`product-status ${item.stock ? "product-status--available" : "product-status--unavailable"}`}>{item.stock ? "disponível" : "indisponível"} </h3>
                <h4 className="product-promotion">{item.promotion && "Em promoção"}</h4> {/*recomendado para booleanas exatas*/}      
                {item.stock > 0 ?
                <button className="buy-btn"> Comprar </button>: 
                <button className="buy-btn" disabled> Comprar </button>
                }
                {item.stock > 1 && item.stock < 3 && <div className="product-last-units"><h5> Ultimas unidades </h5></div>}
                </div>
        })
        }
        </div>
        </div>
    )
}