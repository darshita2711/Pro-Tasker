const API_URL = import.meta.env.VITE_API_URL;

// Common function to send API requests
async function apiRequest(endpoint, method, data,token = null) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    method: method,
    headers: {
      "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),

    },
    body: data ? JSON.stringify(data) : undefined,
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Something went wrong");
  }

  return result;
}
// Get the authenticated user's details
export function getMe(token) {
  return apiRequest("/api/auth/me", "GET", null, token);
}
// Register a new user
export function registerUser(userData) {
  return apiRequest("/api/auth/register", "POST", userData);
}

// Login an existing user
export function loginUser(userData) {
  return apiRequest("/api/auth/login", "POST", userData);
}


// Get all projects belonging to the logged-in user
export function getProjects(token) {
  return apiRequest("/api/projects", "GET", null, token);
}

// Create a new project
export function createProject(projectData, token) {
  return apiRequest("/api/projects", "POST", projectData, token);
}

// Delete a project
export function deleteProject(projectId, token) {
  return apiRequest(`/api/projects/${projectId}`, "DELETE", null, token);
}

// Update an existing project
export function updateProject(projectId, projectData, token) {
  return apiRequest(
    `/api/projects/${projectId}`,
    "PUT",
    projectData,
    token
  );
}

// Get one project by ID
export function getProject(projectId, token) {
  return apiRequest(`/api/projects/${projectId}`, "GET", null, token);
}


// Get all tasks belonging to a project
export function getTasks(projectId, token) {
  return apiRequest(`/api/tasks/${projectId}`, "GET", null, token);
}

// Create a task inside a project
export function createTask(projectId, taskData, token) {
  return apiRequest(
    `/api/tasks/${projectId}`,
    "POST",
    taskData,
    token
  );
}


 // Get one task
export function getTask(projectId, taskId, token) {
  return apiRequest(
    `/api/tasks/${projectId}/${taskId}`,
    "GET",
    null,
    token
  );
}

// Update a task
export function updateTask(projectId, taskId, taskData, token) {
  return apiRequest(
    `/api/tasks/${projectId}/${taskId}`,
    "PUT",
    taskData,
    token
  );
}

// Delete a task
export function deleteTask(projectId, taskId, token) {
  return apiRequest(
    `/api/tasks/${projectId}/${taskId}`,
    "DELETE",
    null,
    token
  );
}
