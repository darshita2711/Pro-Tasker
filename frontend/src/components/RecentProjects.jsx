
function RecentProjects() {
  return (
    <section className="recent-projects">
      <div className="section-header">
        <h2>Recent Projects</h2>
        <button className="view-all-btn">View All</button>
      </div>

      <div className="project-list">
        <div className="project-card">
          <h3>Website Development</h3>
          <p>Build a responsive company website.</p>
          <span className="project-date">
            Created: Dec 5, 2026
          </span>
        </div>

        <div className="project-card">
          <h3>Mobile App Development</h3>
          <p>Develop a task management mobile app.</p>
          <span className="project-date">
            Created: Dec 4, 2026
          </span>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Create a personal developer portfolio.</p>
          <span className="project-date">
            Created: Dec 3, 2026
          </span>
        </div>
      </div>
    </section>
  );
}

export default RecentProjects;
