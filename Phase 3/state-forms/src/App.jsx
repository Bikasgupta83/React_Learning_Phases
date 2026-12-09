import { Show_Hide } from "./components/useStatesComponents/Show_Hide";
import { States } from "./components/useStatesComponents/States";
import { AddItems } from "./components/immutablesComponents/AddItems";
import { RemoveItems } from "./components/immutablesComponents/RemoveItems";
import { UpdateItem } from "./components/immutablesComponents/UpdateItem";
import { UpdateObject } from "./components/immutablesComponents/UpdateObject";
import { NameForm } from "./components/ControlledForms/NameForm";
import { SelecteOptions } from "./components/ControlledForms/SelecteOptions";
import { CheckBox } from "./components/ControlledForms/CheckBox";
import { Textarea } from "./components/ControlledForms/Textarea";
import { FormValidation } from "./components/ControlledForms/FormValidation";
import { LiftingApp } from "./components/LiftingStateUp/LiftingApp";

function App(){
  let products = ["Laptop","Mobile","Charging"];
  let object = {
    name:"Bikas",
    age:22
  }

  return(
    <div>

      <h1>UseStates</h1>
      <States /><br />

      <Show_Hide />


      <h1>Immutables</h1>
      <AddItems products = {products} />

      <RemoveItems products = {products} />

      <UpdateItem products={products} />

      <UpdateObject object={object} /> <br /><br />


      <h1>Controlled Forms</h1>
      <NameForm />

      <SelecteOptions /><br/><br/>

      <CheckBox /><br/><br/>

      <Textarea /> <br/><br/>

      <FormValidation />



      <h1>Lifting State up</h1>
      <LiftingApp />
    </div>
  )
}

export default App;