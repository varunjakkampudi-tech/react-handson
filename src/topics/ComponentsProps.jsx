// Topic: Components & Props — function components, prop passing, children, default props.
function Avatar({ name, size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%", background: "#4f46e5",
      color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700,
    }}>
      {name[0]}
    </div>
  );
}

function Card({ title, children }) {
  // `children` is just a special prop — whatever is nested between <Card>...</Card>
  return (
    <div className="card">
      <h4>{title}</h4>
      {children}
    </div>
  );
}

export default function ComponentsProps() {
  return (
    <>
      <h2>Components & Props <span className="tag">topic</span></h2>
      <div className="card" style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Avatar name="Aria" />
        <Avatar name="Zed" size={60} />
        <p>Props flow <b>one direction</b>: parent → child. A child never mutates its own props.</p>
      </div>
      <Card title="Using children">
        <p>Anything nested inside <code>{"<Card>"}</code> becomes <code>props.children</code> — this paragraph is an example.</p>
      </Card>
    </>
  );
}
