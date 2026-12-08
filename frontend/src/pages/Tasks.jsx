import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getProjects,
  getTasks,
  deleteTask,
} from "../services/api";
import { useAuth } from "../context/AuthContext";


function Tasks() {
    const navigate = useNavigate();
    const { token } = useAuth();
    const [tasks, setTasks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // Fetch projects and their tasks
  useEffect(() => {
    async function fetchAllTasks() {
      try {
        const projectResult = await getProjects(token);

        const projects = Array.isArray(projectResult)
          ? projectResult
          : projectResult.projects || [];

        const taskResults = await Promise.all(
          projects.map(async (project) => {
            const result = await getTasks(project._id, token);

            const projectTasks = Array.isArray(result)
              ? result
              : result.tasks || [];

            return projectTasks.map((task) => ({
              ...task,
              projectId: project._id,
              projectName: project.name,
            }));
          })
        );

        setTasks(taskResults.flat());
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    if (token) {
      fetchAllTasks();
    }
  }, [token]);

  // Delete a task
  async function handleDelete(task) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteTask(task.projectId, task._id, token);

      setTasks((previousTasks) =>
        previousTasks.filter((item) => item._id !== task._id)
      );
    } catch (error) {
      setError(error.message);
    }
  }

  // Apply filters
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesStatus && matchesPriority;
  });

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <div>
          <h1>My Tasks</h1>
          <p>Manage and track all your tasks in one place.</p>
        </div>

        <button  className="create-project-btn"
        onClick={() => navigate("/projects")}>
          + Create Task
        </button>
      </div>

      {/* Task Filters */}
     
{/* Task Filters */}
<div className="task-filters">
  <select
    value={statusFilter}
    onChange={(e) => setStatusFilter(e.target.value)}
  >
    <option value="all">All Status</option>
    <option value="To Do">To Do</option>
    <option value="In Progress">In Progress</option>
    <option value="Done">Done</option>
  </select>

  <select
    value={priorityFilter}
    onChange={(e) => setPriorityFilter(e.target.value)}
  >
    <option value="all">All Priorities</option>
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
  </select>
</div>

       {loading && <p>Loading tasks...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && filteredTasks.length === 0 && (
        <p>No tasks found.</p>
      )}

      {/* Task List */}
      <div className="task-list">
        {!loading &&
          filteredTasks.map((task) => (
            <div className="task-card" key={task._id}>
              <div className="task-info">
                <h3>{task.title}</h3>
                <p>{task.projectName}</p>
              </div>

              <span className={`task-priority ${task.priority?.toLowerCase()}`}>
                {task.priority}
              </span>

              <span className="task-status">
                {task.status}
              </span>

              <div className="task-actions">
                <button
                  className="edit-task-btn"
                  onClick={() =>
                    navigate(
                      `/projects/${task.projectId}/tasks/edit/${task._id}`
                    )
                  }
                >
                  Edit
                </button>

                <button
                  className="delete-task-btn"
                  onClick={() => handleDelete(task)}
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

export default Tasks;
