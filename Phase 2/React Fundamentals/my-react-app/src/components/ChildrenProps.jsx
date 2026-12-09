export function ChildrenProps({children}){
    return(
        <div>
            <p>{children.name}</p>
            <p>{children.age}</p>
        </div>
    )
}