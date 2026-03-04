import axios from "axios";
import { AuthResponse, User, Project, Task } from "../types";

const API_BASE_URL = "http://localhost:4000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth service
export const authService = {
  register: (email: string, password: string, name: string) =>
    api.post<AuthResponse>("/auth/register", { email, password, name }),

  login: (email: string, password: string) =>
    api.post<AuthResponse>("/auth/login", { email, password }),
};

// User service
export const userService = {
  getProfile: () => api.get<User>("/users/me"),
  updateProfile: (name: string, password?: string) =>
    api.put<User>("/users/me", { name, ...(password && { password }) }),
};

// Project service
export const projectService = {
  getAll: () => api.get<Project[]>("/projects"),
  create: (title: string, description?: string) =>
    api.post<Project>("/projects", { title, description }),
  getById: (id: string) => api.get<Project & { tasks: Task[] }>(`/projects/${id}`),
  update: (id: string, title: string, description?: string) =>
    api.put<Project>(`/projects/${id}`, { title, description }),
  delete: (id: string) => api.delete(`/projects/${id}`),
};

// Task service
export const taskService = {
  create: (projectId: string, title: string, description?: string) =>
    api.post<Task>("/tasks", { projectId, title, description }),
  listByProject: (projectId: string, page = 1, limit = 10, status?: string) =>
    api.get<Task[]>("/tasks/project/" + projectId, { params: { page, limit, status } }),
  getById: (id: string) => api.get<Task>(`/tasks/${id}`),
  update: (id: string, title: string, description?: string) =>
    api.put<Task>(`/tasks/${id}`, { title, description }),
  updateStatus: (id: string, status: "TODO" | "IN_PROGRESS" | "DONE") =>
    api.patch<Task>(`/tasks/${id}/status`, { status }),
  delete: (id: string) => api.delete(`/tasks/${id}`),
};

export default api;
