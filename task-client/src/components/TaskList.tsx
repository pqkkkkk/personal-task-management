import type { Task, UpdateTaskDto } from '../types/Task';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onUpdate: (id: number, task: UpdateTaskDto) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

export default function TaskList({ tasks, onUpdate, onDelete, isLoading }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg border border-indigo-100">
        <p className="text-indigo-400 text-lg">📋</p>
        <p className="text-indigo-600 font-medium mt-2">Chưa có task nào. Hãy thêm task mới!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
          isLoading={isLoading}
        />
      ))}
    </div>
  );
}
