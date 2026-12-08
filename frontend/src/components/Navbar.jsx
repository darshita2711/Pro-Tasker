
import { Link,useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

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
        <button className="login-button" onClick={() => navigate("/login")}>
          Login
        </button>
        <button className="register-button" onClick={() => navigate("/register")}>
          Register
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
