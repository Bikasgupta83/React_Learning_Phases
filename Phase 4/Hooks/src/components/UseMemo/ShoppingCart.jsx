import { useMemo, useState } from "react"

export function ShoppingCart() {
    const [price, setPrice] = useState(100);
    const [quantity, setQuantity] = useState(2);

    const total = useMemo(() => {
        console.log("Calculating total...")

        return price * quantity;

    }, [price, quantity])

    return (
        <div className="border-2 border-black p-2 w-70 m-5 rounded-sm">
            <div className="border-1 border-black p-2 mb-2 rounded-sm bg-gray-100">
                <h1><span className="font-bold">Price :</span> {price}</h1>
                <h1><span className="font-bold">Quantity :</span> {quantity}</h1>

                <h2><span className="font-bold">Total :</span> {total}</h2>
            </div>

            <div className="flex gap-2 justify-between">
                <button className="bg-green-500 text-white rounded-sm p-1 cursor-pointer" onClick={() => setPrice((prevPrice) => prevPrice + 10)}>Inrease Price</button>
                <button className="bg-green-500 text-white rounded-sm p-1 cursor-pointer" onClick={() => setQuantity((prevQuantity) => prevQuantity + 1)}>Increase Quantity</button>
            </div>
        </div>
    )
}