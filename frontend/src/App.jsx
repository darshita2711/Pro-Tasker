import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import CreateProject from "./pages/CreateProject";
import EditProject from "./pages/EditProject";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProjectDetails from "./pages/ProjectDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
    <AuthProvider>
    <div className="app">
        <Navbar />

        <Routes>
          {/* Public routes - anyone can access */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes - login required */}
          <Route element={<ProtectedRoute />}> 
          <Route path="/" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/projects/create" element={<CreateProject />} />
          <Route path="/projects/edit/:id" element={<EditProject />} />
          <Route path="/projects/:projectId/tasks/create" element={<CreateTask />} />
          <Route path="/projects/:projectId/tasks/edit/:taskId" element={<EditTask />} />
          
          <Route path="/projects/:id" element={<ProjectDetails />} />
          </Route>
        </Routes>
      </div>
    </AuthProvider>
      </BrowserRouter>
  );
}

export default App;