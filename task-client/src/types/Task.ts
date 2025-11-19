export type TaskStatus = 'InProgress' | 'Completed';

export const TaskStatusMap: { [key in TaskStatus]: number } = {
  InProgress: 0,
  Completed: 1,
};

export interface Task {
  id: number;
  title: string;
  description: string;
  status: number;
  statusText: TaskStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateTaskDto {
  title: string;
  description: string;
  status?: number;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: number;
}
