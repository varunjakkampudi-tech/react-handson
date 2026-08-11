// Topic: HOC & Render Props — two older patterns for sharing behavior (mostly replaced by hooks now).
import { useState } from "react";

// Higher-Order Component: a function that takes a component, returns an enhanced component.
function withLoading(Wrapped) {
  return function WithLoading({ isLoading, ...rest }) {
    if (isLoading) return <p>Loading (via HOC)...</p>;
    return <Wrapped {...rest} />;
  };
}

function UserList({ users }) {
  return <ul>{users.map((u) => <li key={u}>{u}</li>)}</ul>;
}
const UserListWithLoading = withLoading(UserList);

// Render Props: a component takes a FUNCTION as a prop (or children) to decide what to render.
function MouseTracker({ render }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })} style={{ height: 80, background: "#eef2ff", borderRadius: 8 }}>
      {render(pos)}
    </div>
  );
}

export default function HocRenderProps() {
  const [loading, setLoading] = useState(true);
  return (
    <>
      <h2>HOC & Render Props <span className="tag">topic</span></h2>
      <div className="card">
        <button onClick={() => setLoading((l) => !l)}>Toggle loading</button>
        <UserListWithLoading isLoading={loading} users={["Aria", "Zed"]} />
        <p>Modern equivalent: a <code>useUsers()</code> hook returning <code>{"{ users, isLoading }"}</code>.</p>
      </div>
      <div className="card">
        <MouseTracker render={(pos) => <p>Mouse at ({pos.x}, {pos.y}) — move inside the box above</p>} />
      </div>
    </>
  );
}
