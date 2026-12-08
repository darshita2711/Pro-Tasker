import { useNavigate } from "react-router-dom";

function Tasks() {
    const navigate = useNavigate();
  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <div>
          <h1>My Tasks</h1>
          <p>Manage and track all your tasks in one place.</p>
        </div>

        <button  className="create-project-btn"
        onClick={() => navigate("/projects/12345/tasks/create")}>
          + Create Task
        </button>
      </div>

      {/* Task Filters */}
      <div className="task-filters">
        <select>
          <option value="all">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>

        <select>
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      {/* Task List */}
      <div className="task-list">
        <div className="task-card">
          <div className="task-info">
            <h3>Design Homepage</h3>
            <p>Website Development</p>
          </div>

          <span className="task-priority high">High</span>
          <span className="task-status pending">To Do</span>

           <div className="task-actions">
  <button
    className="edit-task-btn"
    onClick={() =>
      navigate("/projects/12345/tasks/edit/67890")
    }
  >
    Edit
  </button>

  <button
    className="delete-task-btn"
    onClick={() => alert("Delete functionality coming soon!")}
  >
    Delete
  </button>
</div>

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
    </div>
  );
}

export default Tasks;
