import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="navbar">
      <Link to="/home">Home</Link>

      <Link to="/products">Products</Link>

      <Link to="/cart">Cart</Link>

      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}

export default Navbar;
