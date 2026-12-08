
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import RecentProjects from "../components/RecentProjects";
import UpcomingTasks from "../components/UpcomingTasks";

import { getProjects, getTasks } from "../services/api";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        const projectResult = await getProjects(token);

        const projectList = Array.isArray(projectResult)
          ? projectResult
          : projectResult.projects || [];

        setProjects(projectList);

        const taskResults = await Promise.all(
          projectList.map(async (project) => {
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
      fetchDashboardData();
    }
  }, [token]);

  const completedTasks = tasks.filter(
    (task) => task.status === "Done"
  ).length;

  const recentProjects = [...projects]
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 3);

  const upcomingTasks = tasks
    .filter((task) => task.status !== "Done")
    .sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    })
    .slice(0, 3);

  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome to Pro-Tasker!</h1>
          <p>Manage your projects and tasks in one place.</p>
        </div>

        <button
          className="create-project-btn"
          onClick={() => navigate("/projects/create")}
        >
          + Create Project
        </button>
      </div>

      {loading && <p>Loading dashboard...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <>
          <div className="dashboard-cards">
            <div className="dashboard-card">
              <h3>Total Projects</h3>
              <p>{projects.length}</p>
            </div>

            <div className="dashboard-card">
              <h3>Total Tasks</h3>
              <p>{tasks.length}</p>
            </div>

            <div className="dashboard-card">
              <h3>Completed Tasks</h3>
              <p>{completedTasks}</p>
            </div>
          </div>

          <RecentProjects projects={recentProjects} />

          <UpcomingTasks tasks={upcomingTasks} />
        </>
      )}
    </main>
  );
}

export default Dashboard;
