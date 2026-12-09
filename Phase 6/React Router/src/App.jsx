import { Link } from "react-router";

function App(){
  return(
    <div>
      App

      <nav>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </div>
  )
}

export default App;