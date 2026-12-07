
import "./App.css";
import Navbar from "./components/Navbar";
import RecentProjects from "./components/RecentProjects";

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

          {/* Upcoming Tasks */}
          <section className="upcoming-tasks">
            <div className="section-header">
              <h2>Upcoming Tasks</h2>
              <button className="view-all-btn">View All</button>
            </div>

            <div className="task-list">
              <div className="task-card">
                <div className="task-info">
                  <h3>Design Homepage</h3>
                  <p>Website Development</p>
                </div>

                <span className="task-priority high">High</span>
                <span className="task-status pending">To Do</span>
              </div>

              <div className="task-card">
                <div className="task-info">
                  <h3>Build Login Page</h3>
                  <p>Mobile App Development</p>
                </div>

                <span className="task-priority medium">Medium</span>
                <span className="task-status progress">In Progress</span>
              </div>

              <div className="task-card">
                <div className="task-info">
                  <h3>Complete Portfolio</h3>
                  <p>Portfolio Website</p>
                </div>

                <span className="task-priority low">Low</span>
                <span className="task-status completed">Done</span>
              </div>
            </div>
          </section>


      </main>
    </div>
  );
}

export default App;