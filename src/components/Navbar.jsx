import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ background: "#444", padding: "10px", textAlign: "center" }}>
      <Link to="/" style={{ color: "white", margin: "0 15px", textDecoration: "none" }}>Home</Link>
      <Link to="/add" style={{ color: "white", margin: "0 15px", textDecoration: "none" }}>Add Blog</Link>
    </nav>
  );
}
