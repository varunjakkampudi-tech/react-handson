// Topic: Portals — render a child outside its parent DOM hierarchy (e.g. modals).
import { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

function Modal({ onDismiss, children }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, []);

  function dismiss() {
    dialogRef.current.close();
    onDismiss();
  }

  // The portal places the element in document.body. The native dialog, not the
  // portal, moves focus, makes the background inert, and restores focus on close.
  return createPortal(
    <dialog
      ref={dialogRef}
      className="card portal-dialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
    >
      <h3 id={titleId}>Portal example</h3>
      {children}
      <button type="button" onClick={dismiss}>Close</button>
    </dialog>,
    document.body,
  );
}

export default function PortalsDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <h2>Portals <span className="tag">topic</span></h2>
      <div className="card">
        <button type="button" onClick={() => setOpen(true)}>Open modal (via Portal)</button>
        <p>Even though <code>{"<Modal>"}</code> is written inside this card in JSX, it actually
        renders into <code>document.body</code> — inspect the DOM while it's open to confirm.</p>
      </div>
      {open && <Modal onDismiss={() => setOpen(false)}><p>I'm rendered outside the card's DOM subtree!</p></Modal>}
    </>
  );
}
