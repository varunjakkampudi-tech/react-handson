// Topic: Custom Hooks — extract reusable stateful logic into a `useXyz` function.
import { useEffect, useState } from "react";

// A custom hook is just a function that calls other hooks and returns some state/logic.
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize); // always clean up
  }, []);
  return width;
}

function useToggle(initial = false) {
  const [value, setValue] = useState(initial);
  const toggle = () => setValue((v) => !v);
  return [value, toggle];
}

export default function CustomHooks() {
  const width = useWindowWidth();
  const [isOpen, toggleOpen] = useToggle(false);

  return (
    <>
      <h2>Custom Hooks <span className="tag">topic</span></h2>
      <div className="card">
        <p>Window width (via <code>useWindowWidth()</code>): <b>{width}px</b> — resize the window to see it update.</p>
      </div>
      <div className="card">
        <button onClick={toggleOpen}>{isOpen ? "Close" : "Open"} (via useToggle())</button>
        {isOpen && <p>Panel content — the on/off logic is reusable across any component now.</p>}
      </div>
    </>
  );
}
