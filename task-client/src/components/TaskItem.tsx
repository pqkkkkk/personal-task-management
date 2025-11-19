import { useState } from 'react';
import type { Task, UpdateTaskDto } from '../types/Task';

interface TaskItemProps {
  task: Task;
  onUpdate: (id: number, task: UpdateTaskDto) => void;
  onDelete: (id: number) => void;
  isLoading?: boolean;
}

export default function TaskItem({ task, onUpdate, onDelete, isLoading }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleToggleComplete = () => {
    onUpdate(task.id, { status: task.statusText === 'InProgress' ? 1 : 0 });
  };

  const handleSaveEdit = () => {
    if (!editTitle.trim()) return;
    onUpdate(task.id, { title: editTitle, description: editDescription });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-xl shadow-lg border-2 border-indigo-400">
        <div className="mb-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full text-indigo-900 px-3 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Tiêu đề task..."
          />
        </div>
        <div className="mb-3">
          <textarea
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full text-indigo-900 px-3 py-2 border border-indigo-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            placeholder="Mô tả task..."
            rows={2}
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSaveEdit}
            disabled={isLoading}
            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 px-4 rounded-lg hover:from-green-600 hover:to-emerald-700 disabled:from-gray-400 disabled:to-gray-400 transition-all duration-200 shadow-md font-medium"
          >
            ✓ Lưu
          </button>
          <button
            onClick={handleCancelEdit}
            disabled={isLoading}
            className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-2 px-4 rounded-lg hover:from-gray-600 hover:to-gray-700 disabled:from-gray-400 disabled:to-gray-400 transition-all duration-200 shadow-md font-medium"
          >
            Hủy
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-white p-4 rounded-xl shadow-lg border border-indigo-100 hover:shadow-xl transition-all duration-200 ${task.statusText === 'Completed' ? 'opacity-70 bg-gradient-to-r from-gray-50 to-gray-100' : 'hover:border-indigo-200'}`}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.statusText === 'Completed'}
          onChange={handleToggleComplete}
          disabled={isLoading}
          className="mt-1 w-5 h-5 cursor-pointer accent-indigo-600"
        />
        <div className="flex-1">
          <h3 className={`text-lg font-semibold ${task.statusText === 'Completed' ? 'line-through text-gray-500' : 'text-indigo-900'}`}>
            {task.title}
          </h3>
          {task.description && (
            <p className={`text-sm mt-1 ${task.statusText === 'Completed' ? 'line-through text-gray-400' : 'text-indigo-700'}`}>
              {task.description}
            </p>
          )}
          <div className="flex gap-2 mt-3">
            <button
              onClick={() => setIsEditing(true)}
              disabled={isLoading}
              className="text-sm bg-gradient-to-r from-amber-500 to-orange-500 text-white py-1 px-3 rounded-lg hover:from-amber-600 hover:to-orange-600 disabled:from-gray-400 disabled:to-gray-400 transition-all duration-200 shadow-sm font-medium"
            >
              ✏️ Sửa
            </button>
            <button
              onClick={() => onDelete(task.id)}
              disabled={isLoading}
              className="text-sm bg-gradient-to-r from-red-500 to-rose-600 text-white py-1 px-3 rounded-lg hover:from-red-600 hover:to-rose-700 disabled:from-gray-400 disabled:to-gray-400 transition-all duration-200 shadow-sm font-medium"
            >
              🗑️ Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
