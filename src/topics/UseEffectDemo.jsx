// Topic: useEffect — synchronizing with the outside world, cleanup, dependency array.
import { useEffect, useState } from "react";

export default function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0);
  const [draft, setDraft] = useState("1");
  const [result, setResult] = useState(null);
  const id = Number(draft);
  const valid = /^[0-9]+$/.test(draft) && Number.isSafeInteger(id) && id > 0;

  // One interval per effect setup. React may replay setup and cleanup in development.
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // A local timer stands in for an async request. No request is made to a real API.
  useEffect(() => {
    if (!valid) return;
    let active = true;
    const timeout = setTimeout(() => {
      if (active) setResult({ draft, title: `Post #${id} title (simulated fetch)` });
    }, 400);
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [draft, id, valid]);

  let status = "Enter a positive whole-number post ID.";
  if (valid) status = result?.draft === draft ? result.title : "Loading...";

  return (
    <>
      <h2>useEffect <span className="tag">topic</span></h2>
      <div className="card">
        <p>Seconds since mount (interval effect with cleanup): <b>{seconds}</b></p>
      </div>
      <div className="card">
        <label>
          Post ID{" "}
          <input
            type="text"
            inputMode="numeric"
            aria-describedby="post-id-help"
            aria-invalid={!valid}
            value={draft}
            onChange={(event) => {
              setResult(null);
              setDraft(event.target.value);
            }}
          />
        </label>
        <p id="post-id-help">Use digits for a positive whole number within JavaScript’s safe integer range.</p>
        <p role="status">{status}</p>
        <p>A valid edit schedules a new simulated read. Cleanup cancels the previous
        timer, so an earlier result cannot overwrite the current one. For a real
        request, use an abort signal when possible, and ignore any result that is
        no longer current.</p>
      </div>
    </>
  );
}
