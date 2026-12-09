// import { useEffect } from "react";
// import { FetchData } from "./components/FetchData";
// import { Counter } from "./components/Counter";

import { useCounter } from "./components/Custome_Hooks/useCounter";
// import { UseCallback } from "./components/UseCallback/UseCallback";

// import { ShoppingCart } from "./components/UseMemo/ShoppingCart";
// import { BackgroundColorUseRef } from "./components/UseRef/BackgroundColorUseRef";
// import { CountUseRef } from "./components/UseRef/countUseRef";

// import { RerenderingExample } from "./components/Rerendering_Example/RerenderingExample";

// import { FocusOnInput } from "./components/UseRef/FocusOnInput";

// import { EffectCleanUp } from "./components/EffectCleanUp";

function App() {
  // useEffect(() => {
  //   console.log("Component appeared on screen");
  // }, []);




  // Custom Hook
  const {count,increase,decrease,reset} = useCounter();

  return(
    <>
      {/* <Counter /> */}

      {/* <FetchData /> */}

      {/* <EffectCleanUp /> */}

      {/* <FocusOnInput /> */}


      {/* <RerenderingExample /> */}

      {/* <CountUseRef /> */}

      {/* <BackgroundColorUseRef /> */}

      {/* <ShoppingCart /> */}

      {/* <UseCallback /> */}



      {/* Customer Hooks */}
      <div className="rounded-sm bg-gray-100 grid grid-cols-1 w-50 border-1 border-black m-5 p-5">
        <h2 className="text-orange-300 flex justify-center items-center mb-1 border bg-white rounded-2xl">{count}</h2>
        <button className="active:bg-gray-700 border-1 border-black bg-black text-white rounded-sm p-1 mb-1 cursor-pointer hover:bg-gray-800" onClick={increase}>Increase</button>
        <button className="active:bg-gray-700 border-1 border-black bg-black text-white rounded-sm p-1 mb-1 cursor-pointer hover:bg-gray-800" onClick={decrease}>Decrease</button>
        <button className="active:bg-gray-700 border-1 border-black bg-black text-white rounded-sm p-1 mb-1 cursor-pointer hover:bg-gray-800" onClick={reset}>Reset</button>
      </div>
    </>
  )
}

export default App;