import { NavLink } from "react-router";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          ☕ Campus Café
        </NavLink>
        <div className="nav-links">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Home
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Menu
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
