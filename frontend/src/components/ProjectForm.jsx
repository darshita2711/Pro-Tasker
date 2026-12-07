
function ProjectForm() {
  return (
    <div className="project-form-container">
      <h2>Create New Project</h2>
      <p>Enter your project details below.</p>

      <form className="project-form">
        <div className="form-group">
          <label htmlFor="projectName">Project Name</label>
          <input
            type="text"
            id="projectName"
            name="name"
            placeholder="Enter project name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="projectDescription">Description</label>
          <textarea
            id="projectDescription"
            name="description"
            rows="4"
            placeholder="Describe your project"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="cancel-btn">
            Cancel
          </button>

          <button type="submit" className="create-project-btn">
            Create Project
          </button>
        </div>
      </form>
    </div>
  );
}

export default ProjectForm;
