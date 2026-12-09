import { useState } from "react"

export function UpdateItem({products}){
    const [items,setItems] = useState(products);

    function handler(){
        setItems(
            items.map((item)=>
                item == "Mobile" ? "Iphone" : item
            )
        )
    }
    return(<>
        <h2>Update Items</h2>
        {items.map((item,idx)=>(
            <p key={idx}>{item}</p>
        ))}

        <button onClick={handler}>Replace Mobile</button>
    </>)
}