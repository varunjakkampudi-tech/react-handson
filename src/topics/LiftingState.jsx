// Topic: Composition & Lifting State - shared state moves up to the nearest common parent.
import { useId, useState } from "react";

function TemperatureInput({ label, value, onChange }) {
  const id = useId();
  return (
    <p><label htmlFor={id}>{label}</label>{": "}<input id={id} type="text" inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)} /></p>
  );
}

function convert(value, from) {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value)) return "";
  const n = Number(value);
  const converted = from === "celsius" ? n * (9 / 5) + 32 : (n - 32) * (5 / 9);
  return Number.isFinite(converted) ? String(Number(converted.toFixed(2))) : "";
}

export default function LiftingState() {
  // Store only the last edited field and its text. Derive the other field without
  // rounding the user's input or treating an empty draft as zero.
  const [{ scale, value }, setTemperature] = useState({ scale: "celsius", value: "20" });
  const celsius = scale === "celsius" ? value : convert(value, "fahrenheit");
  const fahrenheit = scale === "fahrenheit" ? value : convert(value, "celsius");

  return (
    <>
      <h2>Composition &amp; Lifting State <span className="tag">topic</span></h2>
      <div className="card">
        <TemperatureInput label="Celsius" value={celsius} onChange={(text) => setTemperature({ scale: "celsius", value: text })} />
        <TemperatureInput label="Fahrenheit" value={fahrenheit} onChange={(text) => setTemperature({ scale: "fahrenheit", value: text })} />
        <p>Both inputs stay in sync because they share one source of truth in the parent. The converted value is rounded to two decimal places.</p>
      </div>
    </>
  );
}
