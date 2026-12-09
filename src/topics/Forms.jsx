// Topic: Forms — controlled vs uncontrolled inputs.
import { useId, useRef, useState } from "react";

export default function Forms() {
  const id = useId();
  const [controlledValue, setControlledValue] = useState("");
  const uncontrolledRef = useRef(null);
  const [submitted, setSubmitted] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const values = { controlled: controlledValue, uncontrolled: uncontrolledRef.current.value };
    setSubmitted((previous) => ({ count: (previous?.count ?? 0) + 1, values }));
  }

  return (
    <>
      <h2>Forms — Controlled vs Uncontrolled <span className="tag">topic</span></h2>
      <form className="card" onSubmit={handleSubmit}>
        <p>
          <label htmlFor={id + "-controlled"}>Controlled (React owns the value)</label>{" "}
          <input
            id={id + "-controlled"}
            value={controlledValue}
            onChange={(e) => setControlledValue(e.target.value)}
          />
        </p>
        <p>
          <label htmlFor={id + "-uncontrolled"}>Uncontrolled (DOM owns the value, read via ref)</label>{" "}
          <input id={id + "-uncontrolled"} ref={uncontrolledRef} defaultValue="" />
        </p>
        <button type="submit">Submit</button>
      </form>
      <p role="status">
        {submitted ? "Submission " + submitted.count + " recorded. Submitted values follow." : ""}
      </p>
      {submitted && (
        <section aria-labelledby={id + "-submitted"}>
          <h3 id={id + "-submitted"}>Submitted values</h3>
          <pre className="output">{JSON.stringify(submitted.values, null, 2)}</pre>
        </section>
      )}
    </>
  );
}
