// Topic: Context API — share data across the tree without prop-drilling.
import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function ThemedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext); // no props passed to get here!
  return (
    <>
      <button
        type="button"
        aria-pressed={theme === "dark"}
        onClick={toggleTheme}
        style={{ background: theme === "dark" ? "#111827" : "#4f46e5" }}
      >
        Dark theme
      </button>
      <p>Current theme: {theme}</p>
    </>
  );
}

function DeepChild() {
  return <div style={{ paddingLeft: 20 }}><ThemedButton /></div>;
}

export default function ContextApiDemo() {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <>
      <h2>Context API <span className="tag">topic</span></h2>
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <div className="card">
          <p>No "theme" prop is passed through any component below — <code>DeepChild</code> just
          renders <code>ThemedButton</code>, which reads context directly.</p>
          <DeepChild />
        </div>
      </ThemeContext.Provider>
    </>
  );
}
