// Topic: React Router — nested routes, params, <Outlet/>, useNavigate.
// Uses its own MemoryRouter so it's a self-contained demo inside the app shell.
import { MemoryRouter, Routes, Route, NavLink, Outlet, useParams, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();
  return (
    <div className="card">
      <nav aria-label="Router example" style={{ marginBottom: 12 }}>
        <NavLink to="/" end>Home</NavLink>{" | "}
        <NavLink to="/products/1">Product 1</NavLink>{" | "}
        <NavLink to="/products/2">Product 2</NavLink>{" "}
        <button type="button" onClick={() => navigate(-1)}>Go back</button>
      </nav>
      <Outlet /> {/* the matched child route renders here — this is a "layout route" */}
      <p><code>NavLink</code> marks the current route. The demo keeps its own
        history, so moving between products does not switch lessons.</p>
    </div>
  );
}

function Home() { return <p>Home page.</p>; }

function ProductDetail() {
  const { id } = useParams(); // route param, e.g. "1" from /products/1
  return <p>Viewing product #{id}</p>;
}

export default function ReactRouterDemo() {
  return (
    <>
      <h2>React Router <span className="tag">topic</span></h2>
      <MemoryRouter initialEntries={["/"]}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="products/:id" element={<ProductDetail />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </>
  );
}
