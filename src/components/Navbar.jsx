import { Link } from "react-router-dom";

export default function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>🛍️ Mi Tienda</h2>
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/products">Productos</Link></li>
        <li><Link to="/cart">Carrito ({cartCount})</Link></li>
      </ul>
    </nav>
  );
}