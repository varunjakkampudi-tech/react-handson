// Topic: State & Events — useState, the functional updater, controlled event handlers.
import { useState } from "react";

export default function StateEvents() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>State & Events <span className="tag">topic</span></h2>
      <div className="card">
        <p>Count: <b>{count}</b></p>
        <button onClick={() => setCount((c) => c + 1)}>+1 (functional updater)</button>{" "}
        <button onClick={() => setCount((c) => c - 1)}>-1</button>{" "}
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
      <div className="card">
        <p><b>Why the functional updater?</b> <code>setCount(count + 1)</code> can use a stale
        `count` if called multiple times before a re-render. <code>setCount(c ={'>'} c + 1)</code> always
        reads the latest value. Try clicking fast — it never skips a count.</p>
      </div>
    </>
  );
}
