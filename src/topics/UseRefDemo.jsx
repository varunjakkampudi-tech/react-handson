// Topic: useRef stores values that don't directly drive rendering.
import { useId, useRef, useState } from "react";

export default function UseRefDemo() {
  const draftId = useId();
  const inputRef = useRef(null);
  const rememberedDraft = useRef(null);
  const [text, setText] = useState("");

  function rememberDraft() {
    rememberedDraft.current = text;
  }

  function restoreDraft() {
    if (rememberedDraft.current === null) return;
    setText(rememberedDraft.current);
    inputRef.current?.focus();
  }

  return (
    <>
      <h2>useRef <span className="tag">topic</span></h2>
      <div className="card">
        <p>
          <label htmlFor={draftId}>Draft text</label>{" "}
          <input id={draftId} ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} />
        </p>
        <p>
          <button type="button" onClick={rememberDraft}>Remember draft</button>{" "}
          <button type="button" onClick={restoreDraft}>Restore remembered draft</button>
        </p>
        <p>Remember stores a copy in a ref without requesting a render. Type something else,
          then restore: state updates the displayed text and the DOM ref returns focus to the input.
          The copy lasts only while this lesson is mounted.</p>
      </div>
    </>
  );
}
