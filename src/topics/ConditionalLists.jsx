// Topic: Conditional Rendering & Lists — ternaries, &&, keys.
import { useRef, useState } from "react";

export default function ConditionalLists() {
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState(["Milk", "Eggs", "Bread"]);

  const loadingToggle = useRef(null);
  const removeButtons = useRef(new Map());

  function removeItem(item, index, button) {
    if (document.activeElement === button) {
      const adjacent = items[index + 1] ?? items[index - 1];
      const nextFocus = removeButtons.current.get(adjacent) ?? loadingToggle.current;
      nextFocus?.focus();
    }
    setItems((previous) => previous.filter((value) => value !== item));
  }

  return (
    <>
      <h2>Conditional Rendering & Lists <span className="tag">topic</span></h2>
      <div className="card">
        <button ref={loadingToggle} onClick={() => setLoading((l) => !l)}>Toggle loading</button>
        <p role="status">{loading ? "Loading…" : "Data ready."}</p>
        {items.length === 0 && <p>No items left!</p>}
      </div>
      <div className="card">
        <ul>
          {items.map((item, i) => (
            <li key={item}>
              {item}{" "}
              <button
                type="button"
                aria-label={`Remove ${item}`}
                ref={(button) => {
                  if (button) removeButtons.current.set(item, button);
                  else removeButtons.current.delete(item);
                }}
                onClick={(event) => removeItem(item, i, event.currentTarget)}
              >
                Remove
              </button>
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
