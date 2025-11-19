import { useState } from 'react';
import { TaskStatusMap, type CreateTaskDto } from '../types/Task';

interface TaskFormProps {
  onSubmit: (task: CreateTaskDto) => void;
  isLoading?: boolean;
}

export default function TaskForm({ onSubmit, isLoading }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({ title, description, status: TaskStatusMap.InProgress });
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 bg-white p-6 rounded-xl shadow-lg border border-indigo-100">
      <h2 className="text-2xl font-bold mb-4 text-indigo-900">✨ Thêm Task Mới</h2>
      <div className="mb-4">
        <label htmlFor="title" className="block text-sm font-medium text-indigo-700 mb-2">
          Tiêu đề *
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-indigo-900 px-3 py-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="Nhập tiêu đề task..."
          required
        />
      </div>
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-indigo-700 mb-2">
          Mô tả
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full text-indigo-900 px-3 py-2 border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          placeholder="Nhập mô tả task..."
          rows={3}
        />
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-md font-medium"
      >
        {isLoading ? '⏳ Đang thêm...' : '➕ Thêm Task'}
      </button>
    </form>
  );
}
