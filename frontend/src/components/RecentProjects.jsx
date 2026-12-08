
import { useNavigate } from "react-router-dom";

function RecentProjects({ projects = [] }) {
  const navigate = useNavigate();

  return (
    <section className="recent-projects">
      <div className="section-header">
        <h2>Recent Projects</h2>

        <button
          className="view-all-btn"
          onClick={() => navigate("/projects")}
        >
          View All
        </button>
      </div>

      <div className="project-list">
        {projects.length === 0 ? (
          <p>No projects available yet.</p>
        ) : (
          projects.map((project) => (
            <div
              className="project-card"
              key={project._id}
            >
              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <span className="project-date">
                Created:{" "}
                {new Date(project.createdAt).toLocaleDateString()}
              </span>

              <button
                className="view-project-btn"
                onClick={() => navigate(`/projects/${project._id}`)}
              >
                View Project
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default RecentProjects;
