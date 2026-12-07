
function EditProject() {
  return (
    <div className="create-project-page">
      <div className="project-form-container">
        <h2>Edit Project</h2>
        <p>Update your project details below.</p>

        <form className="project-form">
          <div className="form-group">
            <label htmlFor="projectName">Project Name</label>
            <input
              type="text"
              id="projectName"
              name="name"
              defaultValue="Website Development"
            />
          </div>

          <div className="form-group">
            <label htmlFor="projectDescription">Description</label>
            <textarea
              id="projectDescription"
              name="description"
              rows="4"
              defaultValue="Build a responsive company website."
            />
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn">
              Cancel
            </button>

            <button type="submit" className="create-project-btn">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProject;
