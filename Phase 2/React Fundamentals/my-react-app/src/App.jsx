import { Cards } from "./components/cards/Cards";
import { ChildrenProps } from "./components/ChildrenProps";
import { DestructuringProps } from "./components/DestructuringProps";
import { OnChangePractice } from "./components/events/OnChangePractice";
import { OnclickPractice } from "./components/events/OnclickPractice";
import FunctionsCall from "./components/FunctionsCall";
import { MapAndList } from "./components/MapAndList";
import { PropsPassing } from "./components/PropsPassing";

function App() {
  let isLoggedIn = true;

  let children = {
    name: "Abhishek",
    age: "29"
  }


  let products = [
        "Laptop",
        "Mobile",
        "Keyboard"
      ]





  // if (isLoggedIn) {
  //   return (
  //     <div>
  //       <h1>Function Output</h1>
  //       <FunctionsCall />

  //       <h1>Props Output</h1>
  //       <PropsPassing name="Bikas Gupta" age="23" />

  //       <h1>Destructing Props</h1>
  //       <DestructuringProps name="Abhishek" age="28" />

  //       <h1>Object Props</h1>
  //       <ChildrenProps children={children} />

          // <h1>Map And List</h1>
          // <MapAndList products={products}/>
  //     </div>
  //   );
  // }

  // return <h1>Else Other Condition</h1>



  //? Ternary Operators

  return(
    <>
    {
      (isLoggedIn)?
        <div>
         <h1>Function Output</h1>
          <FunctionsCall />

          <h1>Props Output</h1>
          <PropsPassing name="Bikas Gupta" age="23" />

          <h1>Destructing Props</h1>
          <DestructuringProps name="Abhishek" age="28" />

          <h1>Object Props</h1>
          <ChildrenProps children={children} />

          <h1>Map And List</h1>
          <MapAndList products={products}/>

          <h1>Onclick</h1>
          <OnclickPractice />

          <h1>OnChange</h1>
          <OnChangePractice />

          <h1>Cards</h1>
          <Cards />
          
        </div>
      :
        <div>
          <h1>Please Logged In : True</h1>
          {(isLoggedIn==false) && <button>Login</button>}
        </div>
    }
    </>
  )
}

export default App;