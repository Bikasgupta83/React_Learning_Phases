import { useState } from "react";
import { SearchInput } from "./SearchInput";
import { ProductList } from "./ProductList";

export function LiftingApp(){

    const [search,setSearch] = useState("");

    const products = ["Laptop", "Mobile", "Keyboard", "Mouse"];

    return(
        <div>
            <SearchInput search={search} setSearch={setSearch} />

            <ProductList products={products} search={search} />
        </div>
    )
}