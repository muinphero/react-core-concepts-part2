import Counter from "./Counter";
import "./App.css";
import Batsman from "./Batsman";

function App() {
  function handleClick() {
    alert("I am clicked");
  }

  return (
    <>
      <h1>Vite + React</h1>

      <Counter />

      {/* <button onClick="handleClick()">Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>

      <Batsman />
    </>
  );
}

export default App;
