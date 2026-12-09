import { useState } from "react"

export function SearchBar({onSearch}){
    const [search, setSearch] = useState("");

    function handlerKeyDown(event){
        if(event.key === "Enter"){
            onSearch(search.trim())
            setTimeout(()=>{
                setSearch("")
            },400)
        }
    }

    return(
        <div className="flex m-10 items-center justify-center p-2">
            <div>
                <input 
                    type="text" 
                    value={search} 
                    onChange={(event)=>setSearch(event.target.value)}
                    onKeyDown={handlerKeyDown}
                    placeholder="Enter City name..."
                    className="border-1 rounded-sm p-2 font-semibold w-100 bg-white"
                />
            </div>
        </div>
    )
}