
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        Pro-Tasker
      </div>

      <div className="navbar-links">
         <Link to="/">Dashboard</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/tasks">Tasks</Link>
      </div>

     <div className="navbar-auth">
        <button className="login-button">Login</button>
        <button className="register-button">Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
