import api from './api';
import { type Task, type CreateTaskDto, type UpdateTaskDto } from '../types/Task';

export const taskService = {
  // Lấy tất cả tasks
  getAllTasks: async (): Promise<Task[]> => {
    const response = await api.get<Task[]>('/tasks');
    return response.data.map((task) => ({
      ...task,
      statusText: task.status === 1 ? 'Completed' : 'InProgress',
    }));
  },

  // Lấy task theo ID
  getTaskById: async (id: number): Promise<Task> => {
    const response = await api.get<Task>(`/tasks/${id}`);
    return {
      ...response.data,
      statusText: response.data.status === 1 ? 'Completed' : 'InProgress',
    };
  },

  // Tạo task mới
  createTask: async (task: CreateTaskDto): Promise<Task> => {
    const response = await api.post<Task>('/tasks', task);
    return response.data;
  },

  // Cập nhật task
  updateTask: async (id: number, task: UpdateTaskDto): Promise<Task> => {
    const response = await api.put<Task>(`/tasks/${id}`, task);
    return response.data;
  },

  // Xóa task
  deleteTask: async (id: number): Promise<void> => {
    await api.delete(`/tasks/${id}`);
  },

  // Lọc tasks theo trạng thái
  getTasksByStatus: async (status: number): Promise<Task[]> => {
    const response = await api.get<Task[]>(`/tasks?status=${status}`);

    return response.data.map((task) => ({
      ...task,
      statusText: task.status === 1 ? 'Completed' : 'InProgress',
    }));
  }
};
