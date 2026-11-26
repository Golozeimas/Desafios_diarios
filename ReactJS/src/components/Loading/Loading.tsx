import axios from "axios";
import { useEffect, useState } from "react";
import { Spinner } from "./Spinner";

interface Product {
  id: number;
  title: string;
  description?: string;
  price: number;
  thumbnail: string;
}


function Loading() {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(()=>{
        
    async function loadUser(){
        try{
            setLoading(true)
            const response = await axios.get("https://dummyjson.com/products?delay=3000")
            setProducts(response.data.products)
        }catch(err){
            throw new Error(err)
        }finally{
            setLoading(false)
        }
    }

    loadUser()
    }, [])
    
    if(loading){
        return <div><Spinner/></div>
    }

    return (
    <div>
        {products.map((product) => (
            <div key={product.id}>
                <img src={product.thumbnail} alt={product.title} />
                <h2>{product.title}</h2>
                <p>R$ {product.price}</p>
            </div>
        ))}
    </div>
    );
    
}

export default Loading