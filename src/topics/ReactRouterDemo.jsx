// Topic: React Router — nested routes, params, <Outlet/>, useNavigate.
// Uses its own MemoryRouter so it's a self-contained demo inside the app shell.
import { MemoryRouter, Routes, Route, Link, Outlet, useParams, useNavigate } from "react-router-dom";

function Layout() {
  const navigate = useNavigate();
  return (
    <div className="card">
      <nav style={{ marginBottom: 12 }}>
        <Link to="/">Home</Link>{" | "}
        <Link to="/products/1">Product 1</Link>{" | "}
        <Link to="/products/2">Product 2</Link>{" "}
        <button onClick={() => navigate(-1)}>⟵ back</button>
      </nav>
      <Outlet /> {/* the matched child route renders here — this is a "layout route" */}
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
