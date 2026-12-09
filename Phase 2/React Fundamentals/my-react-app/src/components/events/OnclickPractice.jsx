export function OnclickPractice(){
    function handleClick(){
        console.log("Button Clicked!")
    }

    return(
        <div>
            <button onClick={handleClick}>Click</button>
        </div>
    )
}