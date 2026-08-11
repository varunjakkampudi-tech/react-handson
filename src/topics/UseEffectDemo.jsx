// Topic: useEffect — synchronizing with the outside world, cleanup, dependency array.
import { useEffect, useState } from "react";

export default function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0);
  const [id, setId] = useState(1);
  const [title, setTitle] = useState("(not fetched yet)");

  // Runs once on mount, cleans up on unmount — a ticking clock.
  useEffect(() => {
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer); // cleanup: prevents a leaked interval
  }, []); // empty deps = run once

  // Re-runs whenever `id` changes — simulates fetching data for a changing prop.
  useEffect(() => {
    let active = true; // guards against a stale response overwriting a newer one
    setTitle("Loading...");
    const timeout = setTimeout(() => {
      if (active) setTitle(`Post #${id} title (simulated fetch)`);
    }, 400);
    return () => { active = false; clearTimeout(timeout); };
  }, [id]);

  return (
    <>
      <h2>useEffect <span className="tag">topic</span></h2>
      <div className="card">
        <p>Seconds since mount (interval effect with cleanup): <b>{seconds}</b></p>
      </div>
      <div className="card">
        <p>Post id: <input type="number" value={id} onChange={(e) => setId(Number(e.target.value))} /></p>
        <p>{title}</p>
        <p>Changing the id re-runs the effect (dependency array is <code>[id]</code>); a stale
        in-flight fetch is ignored thanks to the <code>active</code> flag in the cleanup function.</p>
      </div>
    </>
  );
}
