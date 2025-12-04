import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: 10 }}>
      <Link to="/" style={{ marginRight: 10 }}>Головна</Link>
      <Link to="/news" style={{ marginRight: 10 }}>Новини</Link>
      <Link to="/profile" style={{ marginRight: 10 }}>Профіль</Link>
      <Link to="/login">Вхід</Link>
    </nav>
  );
}
