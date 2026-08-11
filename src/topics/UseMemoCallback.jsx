// Topic: useMemo & useCallback — memoize a VALUE vs memoize a FUNCTION.
import { useMemo, useCallback, useState } from "react";

function expensiveSort(items) {
  console.log("  (expensiveSort actually ran)");
  return [...items].sort((a, b) => a - b);
}

export default function UseMemoCallback() {
  const [items] = useState([5, 3, 8, 1, 9, 2]);
  const [unrelatedCount, setUnrelatedCount] = useState(0);

  // Without useMemo, expensiveSort would re-run on EVERY render, including
  // when only `unrelatedCount` changes below.
  const sorted = useMemo(() => expensiveSort(items), [items]);

  // useCallback returns the SAME function reference across renders as long as
  // its deps don't change — useful for props passed to memoized children.
  const handleClick = useCallback(() => console.log("clicked, items:", items), [items]);

  return (
    <>
      <h2>useMemo & useCallback <span className="tag">topic</span></h2>
      <div className="card">
        <p>Sorted (memoized): {sorted.join(", ")}</p>
        <button onClick={() => setUnrelatedCount((c) => c + 1)}>
          Re-render via unrelated state ({unrelatedCount})
        </button>
        <p>Open the console: clicking the button re-renders this component, but
        "(expensiveSort actually ran)" is only logged once — the memoized value is reused.</p>
        <button onClick={handleClick}>Log memoized callback</button>
      </div>
    </>
  );
}
