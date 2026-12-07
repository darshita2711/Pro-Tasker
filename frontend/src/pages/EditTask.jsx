
function EditTask() {
  return (
    <div className="create-task-page">
      <div className="task-form-container">
        <h2>Edit Task</h2>
        <p>Update your task details below.</p>

        <form className="project-form">
          <div className="form-group">
            <label htmlFor="taskTitle">Task Title</label>
            <input
              type="text"
              id="taskTitle"
              name="title"
              defaultValue="Design Homepage"
            />
          </div>

          <div className="form-group">
            <label htmlFor="taskDescription">Description</label>
            <textarea
              id="taskDescription"
              name="description"
              rows="4"
              defaultValue="Create a responsive homepage design."
            />
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select id="priority" name="priority" defaultValue="High">
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" defaultValue="In Progress">
              <option value="To Do">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Done">Done</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              defaultValue="2026-12-15"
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

export default EditTask;
