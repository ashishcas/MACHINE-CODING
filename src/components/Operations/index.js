import React, { useEffect, useState, useRef } from "react";
import "./style.css";

function App() {
  return <CustomProgram />;
}

const half = (number) => number / 2;
const double = (number) => number * 2;
const increment = (number) => number + 1;
const decrement = (number) => number - 1;

const obj = {
  half: half,
  double,
  increment,
  decrement
};

const pipe = (...fns) => (intial) => {
  return fns.reduce((accumulator, fn) => {
    // console.log({ intial }, { accumulator });
    return fn(accumulator);
  }, intial);
};

const CustomProgram = () => {
  // YOUR CODE HERE
  const [actions, setActions] = useState([]);
  const [input, setInput] = useState("");
  const [flow, setFlow] = useState("");

  const inputRef = useRef(null);
  const clickHandler = (event) => {
    if (event.target.id === "clear") {
      setActions([]);
      setInput("");
      console.log(inputRef.current);
      // inputRef.current.value = "";
      return;
    }
    if(!obj[event.target.id]){
        return;
    }
    setActions([...actions, obj[event.target.id]]);
  };

  const changeHandler = (event) => {
    // console.log(event.target.value);
    setInput(event.target.value);
  };

  const submitHandler = () => {
    const result = pipe(...actions)(parseInt(input));
    setFlow(`${input} -> My Function -> ${result}`);
  };

  return (
    <>
      <div className="parent" onClick={clickHandler}>
        <button id="half">Half</button>
        <button id="double">Double</button>
        <button id="increment">Increment</button>
        <button id="decrement">Decrement</button>
        <button id="clear" className="clear">
          Clear
        </button>
      </div>
      <div class="op-display">
        <div>Operations</div>
        {actions &&
          (actions.length
            ? actions.map((item) => <div>{item.name}</div>)
            : null)}
      </div>
      <div className="holder">
        <input onChange={changeHandler} ref={inputRef} value={input} />
        <button onClick={submitHandler}>Submit</button>
      </div>
      <div class="op-display">{flow}</div>
    </>
  );
};

export default App;
