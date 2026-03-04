import React, { useEffect, useState } from "react";
import { projectService } from "../services/api";
import { Project } from "../types";
import "./projects.css";

export const ProjectList: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newProject, setNewProject] = useState({ title: "", description: "" });

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const { data } = await projectService.getAll();
      setProjects(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load projects");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await projectService.create(newProject.title, newProject.description);
      setNewProject({ title: "", description: "" });
      setShowForm(false);
      loadProjects();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create project");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure?")) {
      try {
        await projectService.delete(id);
        loadProjects();
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to delete project");
      }
    }
  };

  if (loading) return <div className="projects-container"><p>Loading...</p></div>;

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h1>Projects</h1>
        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "New Project"}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form className="project-form" onSubmit={handleCreate}>
          <input
            type="text"
            placeholder="Project title"
            value={newProject.title}
            onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={newProject.description}
            onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
          />
          <button type="submit">Create</button>
        </form>
      )}

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-actions">
              <a href={`/projects/${project.id}`}>View</a>
              <button onClick={() => handleDelete(project.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {projects.length === 0 && !loading && (
        <p className="no-data">No projects yet. Create one to get started!</p>
      )}
    </div>
  );
};
