import { useState } from "react"

export function RemoveItems({products}){
    const [items,setItems] = useState(products);

    function handler(itemToRemove){
        setItems(items.filter((item)=> item !== itemToRemove))
    }
    return(<>
        <h2>Remove Item</h2>
        {items.map((item)=>(
            <p key={item}>
                {item}{" "}
                <button onClick={()=>handler(item)}>Remove</button>
            </p>
        ))}
    </>)
}
