import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="rt-navbar">
      <div className="rt-navbar-inner">
        <Link to="/" className="rt-brand">
          Product<span>System</span>
        </Link>

        <nav aria-label="Navegação principal">
          <ul className="rt-nav-list">
            <li>
              <NavLink to="/" end className="rt-nav-link">
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" className="rt-nav-link">
                Produtos
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="rt-nav-link">
                Sobre
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
