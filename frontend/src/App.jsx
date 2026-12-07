

import Navbar from "./components/Navbar";
import RecentProjects from "./components/RecentProjects";
import UpcomingTasks from "./components/UpcomingTasks";
import "./App.css";

function App() {
  return (
    <div className="app">
        <Navbar />

      <main className="dashboard">
        <div className="dashboard-header">
          <div>
            <h1>Welcome to Pro-Tasker!</h1>
            <p>Manage your projects and tasks in one place.</p>
          </div>

          <button className="create-project-btn">
            + Create Project
          </button>
        </div>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Total Projects</h3>
            <p>0</p>
          </div>

          <div className="dashboard-card">
            <h3>Total Tasks</h3>
            <p>0</p>
          </div>

          <div className="dashboard-card">
            <h3>Completed Tasks</h3>
            <p>0</p>
          </div>
        </div>

        <RecentProjects />
        <UpcomingTasks />


      </main>
    </div>
  );
}

export default App;