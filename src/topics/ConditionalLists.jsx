// Topic: Conditional Rendering & Lists — ternaries, &&, keys.
import { useState } from "react";

export default function ConditionalLists() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState(["Milk", "Eggs", "Bread"]);

  return (
    <>
      <h2>Conditional Rendering & Lists <span className="tag">topic</span></h2>
      <div className="card">
        <button onClick={() => setLoading((l) => !l)}>Toggle loading</button>
        <p role="status">{loading ? "Loading…" : "Data ready."}</p>
        {items.length === 0 && <p>No items left!</p>}
      </div>
      <div className="card">
        <ul>
          {items.map((item, i) => (
            <li key={item}>
              {item}{" "}
              <button onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}>remove</button>
            </li>
          ))}
        </ul>
        <p><b>Keys matter:</b> using the item's stable value (not the array index) as the key
        stops React from confusing rows after a removal — try removing "Eggs" and watch the
        remaining items keep their identity correctly.</p>
      </div>
    </>
  );
}
