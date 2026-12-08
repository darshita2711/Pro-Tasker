
import { Link,useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, logout, loading, user } = useAuth();

    function handleLogout() {
    logout();
    navigate("/login");
  }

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
  {loading ? (
    <span>Loading...</span>
  ) : isAuthenticated ? (
    <>
      <span className="user-name">
        {user?.name || "User"}
      </span>

      <button className="login-button" onClick={handleLogout}>
        Logout
      </button>
    </>
  ) : (
    <>
      <button
        className="login-button"
        onClick={() => navigate("/login")}
      >
        Login
      </button>

      <button
        className="register-button"
        onClick={() => navigate("/register")}
      >
        Register
      </button>
    </>
  )}
  </div>
    </nav>
  );
}

export default Navbar;
