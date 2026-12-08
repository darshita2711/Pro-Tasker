
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProjectForm from "../components/ProjectForm";
import { getProject } from "../services/api";
import { useAuth } from "../context/AuthContext";

function EditProject() {
  const { id } = useParams();
  const { token } = useAuth();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    <div className="create-project-page">
      <ProjectForm project={project} isEdit={true} />
    </div>
  );
}

export default EditProject;
