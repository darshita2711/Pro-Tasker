
function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        Pro-Tasker
      </div>

      <div className="navbar-links">
        <a href="#dashboard">Dashboard</a>
        <a href="#projects">Projects</a>
        <a href="#tasks">Tasks</a>
      </div>

     <div className="navbar-auth">
        <button className="login-button">Login</button>
        <button className="register-button">Register</button>
      </div>
    </nav>
  );
}

export default Navbar;
