export function OnChangePractice(){
    function handler(event){
        console.log(event.target);
        console.log(event.target.value);
    }
    return(
        <div>
            <input type="text" onChange={(event)=>handler(event)}/>
            {/* <input type="text" onChange={handler}/> */} {/* React bydefault passed event as argument */}
        </div>
    )
}