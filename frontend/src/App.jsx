
import "./App.css";
import Navbar from "./components/Navbar";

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


          {/* Recent Projects */}
          <section className="recent-projects">
            <div className="section-header">
              <h2>Recent Projects</h2>
              <button className="view-all-btn">View All</button>
            </div>

            <div className="project-list">
              <div className="project-card">
                <h3>Website Development</h3>
                <p>Build a responsive company website.</p>
                <span className="project-date">Created: Dec 5, 2026</span>
              </div>

              <div className="project-card">
                <h3>Mobile App Development</h3>
                <p>Develop a task management mobile app.</p>
                <span className="project-date">Created: Dec 4, 2026</span>
              </div>

              <div className="project-card">
                <h3>Portfolio Website</h3>
                <p>Create a personal developer portfolio.</p>
                <span className="project-date">Created: Dec 3, 2026</span>
              </div>
            </div>
          </section>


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