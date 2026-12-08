import { useNavigate } from "react-router-dom";

function Projects() {
    const navigate = useNavigate();
  return (
    <div className="projects-page">
      <div className="projects-header">
        <div>
          <h1>My Projects</h1>
          <p>Manage and organize all your projects.</p>
        </div>

        <button className="create-project-btn"
        onClick={() => navigate("/projects/create")}>

          + Create Project
        </button>
      </div>

      <div className="projects-container">
        <div className="project-card">
          <h3>Website Development</h3>
          <p>Build a responsive company website.</p>
          <span>Created: Dec 5, 2026</span>

          <button
          className="view-project-btn"
          onClick={() => navigate("/projects/12345")}
        >
          View Project
        </button>
        </div>

        <div className="project-card">
          <h3>Mobile App Development</h3>
          <p>Develop a task management mobile app.</p>
          <span>Created: Dec 4, 2026</span>
        </div>

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>Create a personal developer portfolio.</p>
          <span>Created: Dec 3, 2026</span>
        </div>
      </div>
    </div>
  );
}

export default Projects;
