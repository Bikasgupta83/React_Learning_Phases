import { useEffect, useState } from "react";

export function Cards() {

    const [products, setProduct] = useState([]);

    async function getData() {
        let response = await fetch("https://dummyjson.com/products");
        let data = await response.json();
        setProduct(data.products);
    }

    useEffect(()=>{
        getData();
    },[])

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
            {products.map((product) => {
                return (
                    <div key={product.id} className="overflow-hidden border border-gray-300 rounded-lg shadow-sm p-3 hover:shadow-lg">
                        <div className="thumbnailImg flex h-48 items-center justify-center">
                            <img 
                                src={product.thumbnail} 
                                alt={product.title} 
                                className="h-full w-full object-contain"
                                />
                        </div>
                        <div className="productDetails text-center">
                            <p>{product.title}</p>
                            <p>{product.price}</p>
                        </div>
                        <div className="buttons flex justify-center align-center p-0.5">
                            <button className="bg-amber-500 font-normal text-white rounded-2xl p-2 cursor-pointer hover:bg-amber-600">View Product</button>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}