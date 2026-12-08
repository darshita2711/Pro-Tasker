
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProjects, deleteProject } from "../services/api";
import { useAuth } from "../context/AuthContext";

function Projects() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchProjects() {
    try {
      const result = await getProjects(token);
      setProjects(
        Array.isArray(result) ? result : result.projects || []
      );
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      fetchProjects();
    }
  }, [token]);

  async function handleDelete(projectId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      await deleteProject(projectId, token);

      setProjects((previousProjects) =>
        previousProjects.filter(
          (project) => project._id !== projectId
        )
      );
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div className="projects-page">
      <div className="projects-header">
        <div>
          <h1>My Projects</h1>
          <p>Manage and organize all your projects.</p>
        </div>

        <button
          className="create-project-btn"
          onClick={() => navigate("/projects/create")}
        >
          + Create Project
        </button>
      </div>

      {loading && <p>Loading projects...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && projects.length === 0 && (
        <p>You haven't created any projects yet.</p>
      )}

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project._id}>
            <h3>{project.name}</h3>

            <p>{project.description}</p>

            <span>
              Created:{" "}
              {new Date(project.createdAt).toLocaleDateString()}
            </span>

            <div className="project-actions">
              <button
                className="view-project-btn"
                onClick={() =>
                  navigate(`/projects/${project._id}`)
                }
              >
                View Project
              </button>

              <button
                className="edit-btn"
                onClick={() =>
                  navigate(`/projects/edit/${project._id}`)
                }
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(project._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
