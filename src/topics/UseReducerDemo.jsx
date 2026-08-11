// Topic: useReducer — Redux-like local state for complex transitions.
import { useReducer } from "react";

function reducer(state, action) {
  switch (action.type) {
    case "increment": return { count: state.count + 1 };
    case "decrement": return { count: state.count - 1 };
    case "set": return { count: action.payload };
    case "reset": return { count: 0 };
    default: throw new Error(`Unknown action: ${action.type}`);
  }
}

export default function UseReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
      <h2>useReducer <span className="tag">topic</span></h2>
      <div className="card">
        <p>Count: <b>{state.count}</b></p>
        <button onClick={() => dispatch({ type: "increment" })}>+1</button>{" "}
        <button onClick={() => dispatch({ type: "decrement" })}>-1</button>{" "}
        <button onClick={() => dispatch({ type: "set", payload: 100 })}>Set 100</button>{" "}
        <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
        <p>Prefer this over useState when you have MANY related state transitions —
        the transition logic lives in one place (the reducer) instead of scattered onClick handlers.</p>
      </div>
    </>
  );
}
