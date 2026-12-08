
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createProject, updateProject } from "../services/api";
import { useAuth } from "../context/AuthContext";

function ProjectForm({ project, isEdit = false }) {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Fill the form when editing an existing project
  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name || "",
        description: project.description || "",
      });
    }
  }, [project]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      if (isEdit) {
        await updateProject(project._id, formData, token);
      } else {
        await createProject(formData, token);
      }

      navigate("/projects");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="project-form-container">
      <h2>{isEdit ? "Edit Project" : "Create New Project"}</h2>

      <p>
        {isEdit
          ? "Update your project details below."
          : "Enter your project details below."}
      </p>

      <form className="project-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="projectName">Project Name</label>
          <input
            type="text"
            id="projectName"
            name="name"
            placeholder="Enter project name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="projectDescription">Description</label>
          <textarea
            id="projectDescription"
            name="description"
            rows="4"
            placeholder="Describe your project"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <div className="form-actions">
          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/projects")}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="create-project-btn"
            disabled={loading || (isEdit && !project)}
          >
            {loading
              ? "Saving..."
              : isEdit
                ? "Save Changes"
                : "Create Project"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProjectForm;
