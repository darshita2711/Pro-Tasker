
function UpcomingTasks() {
  return (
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
  );
}

export default UpcomingTasks;
