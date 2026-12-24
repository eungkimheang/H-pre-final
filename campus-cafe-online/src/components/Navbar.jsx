import { NavLink } from "react-router";

export default function Navbar({ cart }) {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  return <header className="header"><NavLink className="brand" to="/">☕ Campus Café</NavLink>
    <nav><NavLink to="/" end>Home</NavLink><NavLink to="/menu">Menu</NavLink>
    <NavLink to="/cart">Cart{count > 0 && <span className="count">{count}</span>}</NavLink></nav>
  </header>;
}
