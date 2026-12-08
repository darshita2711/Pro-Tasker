function ProjectDetails() {
  return (
    <div className="projects-page">
      <div className="projects-header">
        <div>
          <h1>Website Development</h1>
          <p>Build a responsive company website.</p>
        </div>

        <button className="create-project-btn">
          + Create Task
        </button>
      </div>

      <div className="tasks-container">
        <div className="task-card">
          <h3>Design Homepage</h3>
          <p>Create the homepage layout.</p>
          <span>High Priority</span>
          <span>To Do</span>
        </div>

        <div className="task-card">
          <h3>Build Login Page</h3>
          <p>Develop the login interface.</p>
          <span>Medium Priority</span>
          <span>In Progress</span>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;