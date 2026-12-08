
import { useNavigate } from "react-router-dom";

function UpcomingTasks({ tasks = [] }) {
  const navigate = useNavigate();

  return (
    <section className="upcoming-tasks">
      <div className="section-header">
        <h2>Upcoming Tasks</h2>

        <button
          className="view-all-btn"
          onClick={() => navigate("/tasks")}
        >
          View All
        </button>
      </div>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p>No upcoming tasks available.</p>
        ) : (
          tasks.map((task) => (
            <div className="task-card" key={task._id}>
              <div className="task-info">
                <h3>{task.title}</h3>
                <p>{task.projectName}</p>
              </div>

              <span
                className={`task-priority ${task.priority?.toLowerCase()}`}
              >
                {task.priority}
              </span>

              <span className="task-status">
                {task.status}
              </span>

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
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default UpcomingTasks;
