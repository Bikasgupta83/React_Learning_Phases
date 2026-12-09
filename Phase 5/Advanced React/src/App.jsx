import { useState } from "react";
import { CounterError } from "./components/Error_Handling/CounterError";
import ErrorBoundary from "./components/Error_Handling/ErrorBoundary";
import Pagination from "./components/Pagination/Pagination";
import { Accordion } from "./components/Accordion/Accordion";
import { Tabs } from "./components/Tabs_Components/Tabs";
import { UserContext } from "./components/Context_API/UserContext";
import Profile from "./components/Context_API/Profile";
import { AgeContext } from "./components/Context_API/Function_Passing/ageContext";
import { Age } from "./components/Context_API/Function_Passing/Age";
import Counter from "./components/useReducer/Counter";
import ModelApp from "./components/Reuseable_UI_Patterns/Model/ModelApp";
import {Dropdown} from "./components/Reuseable_UI_Patterns/Dropdown";

function App() {
  const [name, setName] = useState("Bikas");

  const [age, setAge] = useState(22);

  const options = ["All", "Electronics", "Clothing", "Books"];

  function handlerAge() {
    setAge(23);
  }


  return (
    <>
      <UserContext.Provider value={{ name, setName }}>
        <Profile />
      </UserContext.Provider>

      <AgeContext.Provider value={{ age, handlerAge }}>
        <Age />
      </AgeContext.Provider>

      {/* <Counter /> */}

      {/* <ModelApp /> */}

      {/* <Dropdown options={options} /> */}

      {/* <Tabs /> */}

      {/* <Accordion /> */}


      {/* <Pagination /> */}


      {/* <ErrorBoundary>
        <CounterError />
      </ErrorBoundary> */}
    </>
  )
}

export default App;