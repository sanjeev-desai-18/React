import React from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  let [counter, setCounter] = React.useState(0);

  function addValue() {
    if (counter < 20) {
      setCounter(counter + 1);
    } else {
      return;
    }
    console.log(counter);
  }

  function reduceValue() {
    if (counter > 0) {
      setCounter(counter - 1);
    } else {
      return;
    }
    console.log(counter);
  }
  return (
    <>
      <h1>Counter : {counter}</h1>
      <button onClick={addValue}>Add Value</button>
      <button onClick={reduceValue}>Reduce Value</button>
    </>
  );
}

export default App;
