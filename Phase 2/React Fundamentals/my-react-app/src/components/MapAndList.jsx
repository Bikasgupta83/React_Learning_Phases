export function MapAndList({products}){
    return(
        <ul>
            {products.map((product)=>{
               return <li key={product}>{product}</li>
            })}
        </ul>
    )
}