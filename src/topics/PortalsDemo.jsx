// Topic: Portals — render a child into a DOM node OUTSIDE the parent hierarchy (e.g. modals).
import { useState } from "react";
import { createPortal } from "react-dom";

function Modal({ onClose, children }) {
  // Rendered into document.body, not wherever <Modal> sits in the component tree —
  // this avoids z-index/overflow:hidden issues from ancestor elements.
  return createPortal(
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div className="card" style={{ background: "#fff", minWidth: 300 }}>
        {children}
        <div><button onClick={onClose}>Close</button></div>
      </div>
    </div>,
    document.body
  );
}

export default function PortalsDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <h2>Portals <span className="tag">topic</span></h2>
      <div className="card">
        <button onClick={() => setOpen(true)}>Open modal (via Portal)</button>
        <p>Even though <code>{"<Modal>"}</code> is written inside this card in JSX, it actually
        renders into <code>document.body</code> — inspect the DOM while it's open to confirm.</p>
      </div>
      {open && <Modal onClose={() => setOpen(false)}><p>I'm rendered outside the card's DOM subtree!</p></Modal>}
    </>
  );
}
