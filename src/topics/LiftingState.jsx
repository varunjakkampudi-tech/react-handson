// Topic: Composition & Lifting State — shared state moves up to the nearest common parent.
import { useState } from "react";

function TemperatureInput({ label, value, onChange }) {
  return (
    <p>{label}: <input type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} /></p>
  );
}

export default function LiftingState() {
  // The state lives in the PARENT so both children can read/write the same value.
  const [celsius, setCelsius] = useState(20);
  const fahrenheit = Math.round(celsius * 9 / 5 + 32);

  return (
    <>
      <h2>Composition & Lifting State <span className="tag">topic</span></h2>
      <div className="card">
        <TemperatureInput label="Celsius" value={celsius} onChange={setCelsius} />
        <TemperatureInput label="Fahrenheit" value={fahrenheit} onChange={(f) => setCelsius(Math.round((f - 32) * 5 / 9))} />
        <p>Both inputs stay in sync because they share ONE source of truth in the parent.</p>
      </div>
    </>
  );
}
