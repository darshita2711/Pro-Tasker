import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProject, getTasks,deleteTask } from "../services/api";
import { useAuth } from "../context/AuthContext";

function ProjectDetails() {
const navigate = useNavigate();
  const { id } = useParams();
  const { token } = useAuth();

  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tasksLoading, setTasksLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch project details
  useEffect(() => {
    async function fetchProject() {
      try {
        const result = await getProject(id, token);
        setProject(result.project || result);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    if (token && id) {
      fetchProject();
    }
  }, [id, token]);

  // Fetch tasks for this project
  useEffect(() => {
    async function fetchTasks() {
      try {
        const result = await getTasks(id, token);

        setTasks(
          Array.isArray(result) ? result : result.tasks || []
        );
      } catch (error) {
        setError(error.message);
      } finally {
        setTasksLoading(false);
      }
    }

    if (token && id) {
      fetchTasks();
    }
  }, [id, token]);

  async function handleDeleteTask(taskId) {
  const confirmed = window.confirm(
    "Are you sure you want to delete this task?"
  );

  if (!confirmed) return;

  try {
    await deleteTask(id, taskId, token);

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task._id !== taskId)
    );
  } catch (error) {
    setError(error.message);
  }
}

  // Conditional returns come after all hooks
  if (loading) {
    return <p>Loading project...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  if (!project) {
    return <p>Project not found.</p>;
  }

  return (
    <div className="projects-page">
      <div className="projects-header">
        <div>
          <h1>{project.name}</h1>
          <p>{project.description}</p>
        </div>
        <button
    className="create-project-btn"
    onClick={() =>
      navigate(`/projects/${project._id}/tasks/create`)
    }
  >
    + Create Task
  </button>
      </div>

      <div className="tasks-container">
        <h2>Project Tasks</h2>

        {tasksLoading && <p>Loading tasks...</p>}

        {!tasksLoading && tasks.length === 0 && (
          <p>No tasks have been created for this project yet.</p>
        )}

        {!tasksLoading &&
          tasks.map((task) => (
            <div className="task-card" key={task._id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <span>{task.priority} Priority</span>
            <span>{task.status}</span>

            <div className="project-actions">
                <button
                className="edit-btn"
                onClick={() =>
                    navigate(`/projects/${id}/tasks/edit/${task._id}`)
                }
                >
                Edit
                </button>

                <button
                className="delete-btn"
                onClick={() => handleDeleteTask(task._id)}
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

export default ProjectDetails;
