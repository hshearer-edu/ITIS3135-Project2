import { Link } from "react-router";
import { useAuth, useUsername } from "../Auth/AuthContext";
import "./Nav.css";

function Nav() {
  const username = useUsername();
  const {logout} = useAuth();

  return (
    <nav className="navbar">
      <div className='links'>
        <Link to="/">Home</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className='login'>
        {username ? <span>Logged in as: {username}</span> : <span>Guest User</span>}
        {username ? <Link onClick={logout} to="/">Logout</Link> : <Link to="/login">Login</Link>}
      </div>
    </nav>
  );
}

export default Nav;