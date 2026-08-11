// Topic: JSX — expressions, attributes, fragments, and what it compiles to.
export default function JsxBasics() {
  const name = "Aria";
  const isLoggedIn = true;
  const items = ["Apples", "Bananas", "Cherries"];

  return (
    <>
      <h2>JSX <span className="tag">topic</span></h2>
      <div className="card">
        <p>JSX embeds JS expressions with <code>{"{ }"}</code>: Hello, {name}!</p>
        <p>{isLoggedIn ? "You are logged in" : "Please log in"}</p>
        <ul>
          {items.map((item) => <li key={item}>{item}</li>) /* always give list items a stable key */}
        </ul>
        {/* A Fragment (<>...</>) groups elements WITHOUT adding an extra DOM node */}
        <p>This paragraph and the list above are siblings, wrapped in a Fragment.</p>
      </div>
      <div className="card">
        <p><b>Under the hood</b>, this JSX:</p>
        <pre className="output">{`<h2 className="title">Hi</h2>`}</pre>
        <p>compiles to a plain function call:</p>
        <pre className="output">{`React.createElement("h2", { className: "title" }, "Hi")`}</pre>
      </div>
    </>
  );
}
