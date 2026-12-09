
import { useState } from "react";

export function AddItems({ products }) {
    const [items, setItems] = useState(products);

    function addNewItem() {
        const newItem = "Keyboard";

        setItems([...items, newItem]);
    }

    return (
        <>
            <h2>Add Items</h2>
            {items.map((product, idx) => {
                return <p key={idx}>{product}</p>;
            })}

            <button onClick={addNewItem}>Add Keyboard</button>
        </>
    );
}
