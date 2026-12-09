export function ProductList({products,search}){
    const filterProducts = products.filter((product)=>(
        product.toLowerCase().includes(search.toLowerCase())
    ))

    return(
        <div>
            <ul>
                {filterProducts.map((product,idx)=>(
                    <li key={idx}>{product}</li>
                ))}
            </ul>
        </div>
    )
}