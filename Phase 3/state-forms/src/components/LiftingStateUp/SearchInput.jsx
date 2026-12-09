export function SearchInput({search,setSearch}){
    return(
        <input 
            type="text"
            value={search}
            placeholder="Search..."
            onChange={event=>setSearch(event.target.value)}
        />
    )
}