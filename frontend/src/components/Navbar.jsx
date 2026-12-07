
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

      <button className="navbar-button">
        Login
      </button>
    </nav>
  );
}

export default Navbar;
