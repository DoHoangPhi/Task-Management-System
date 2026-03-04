import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { projectService, taskService } from "../services/api";
import { Project, Task } from "../types";
import "./projects.css";

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", description: "" });
  const [statusFilter, setStatusFilter] = useState<string>("");

  useEffect(() => {
    if (id) loadProject();
  }, [id]);

  const loadProject = async () => {
    if (!id) return;
    try {
      const { data } = await projectService.getById(id);
      setProject(data);
      setTasks(data.tasks);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to load project");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    try {
      await taskService.create(id, newTask.title, newTask.description);
      setNewTask({ title: "", description: "" });
      setShowForm(false);
      loadProject();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create task");
    }
  };

  const handleTaskStatusChange = async (taskId: string, newStatus: "TODO" | "IN_PROGRESS" | "DONE") => {
    try {
      await taskService.updateStatus(taskId, newStatus);
      loadProject();
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update task");
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (window.confirm("Delete this task?")) {
      try {
        await taskService.delete(taskId);
        loadProject();
      } catch (err: any) {
        setError(err.response?.data?.message || "Failed to delete task");
      }
    }
  };

  if (loading) return <div className="project-detail"><p>Loading...</p></div>;
  if (!project) return <div className="project-detail"><p>Project not found</p></div>;

  const filteredTasks = statusFilter
    ? tasks.filter((t) => t.status === statusFilter)
    : tasks;

  return (
    <div className="project-detail">
      <div className="project-header">
        <button onClick={() => navigate("/projects")}>← Back</button>
        <h1>{project.title}</h1>
      </div>

      {error && <div className="error-message">{error}</div>}

      {project.description && <p className="project-desc">{project.description}</p>}

      <div className="tasks-section">
        <div className="tasks-header">
          <h2>Tasks</h2>
          <button onClick={() => setShowForm(!showForm)}>
            {showForm ? "Cancel" : "New Task"}
          </button>
        </div>

        {showForm && (
          <form className="task-form" onSubmit={handleCreateTask}>
            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Description"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            />
            <button type="submit">Create Task</button>
          </form>
        )}

        <div className="filter-section">
          <label>Filter by status:</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="">All</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>
        </div>

        <div className="tasks-list">
          {filteredTasks.map((task) => (
            <div key={task.id} className="task-item">
              <div className="task-content">
                <h4>{task.title}</h4>
                {task.description && <p>{task.description}</p>}
              </div>
              <div className="task-actions">
                <select
                  value={task.status}
                  onChange={(e) => handleTaskStatusChange(task.id, e.target.value as any)}
                >
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                </select>
                <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <p className="no-data">No tasks yet</p>
        )}
      </div>
    </div>
  );
};
