// Topic: Forms — controlled vs uncontrolled inputs.
import { useRef, useState } from "react";

export default function Forms() {
  const [controlledValue, setControlledValue] = useState("");
  const uncontrolledRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted({ controlled: controlledValue, uncontrolled: uncontrolledRef.current.value });
  }

  return (
    <>
      <h2>Forms — Controlled vs Uncontrolled <span className="tag">topic</span></h2>
      <form className="card" onSubmit={handleSubmit}>
        <p>
          Controlled (React owns the value):{" "}
          <input value={controlledValue} onChange={(e) => setControlledValue(e.target.value)} />
        </p>
        <p>
          Uncontrolled (DOM owns the value, read via ref):{" "}
          <input ref={uncontrolledRef} defaultValue="" />
        </p>
        <button type="submit">Submit</button>
      </form>
      {submitted && (
        <pre className="output">{JSON.stringify(submitted, null, 2)}</pre>
      )}
    </>
  );
}
