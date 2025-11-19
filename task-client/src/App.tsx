import { useState, useEffect, useCallback } from 'react';
import type { Task, CreateTaskDto, UpdateTaskDto } from './types/Task';
import { taskService } from './services/taskService';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskFilter from './components/TaskFilter';
import type { FilterType } from './components/TaskFilter';
import './App.css';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
  const [currentFilter, setCurrentFilter] = useState<FilterType>('All');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await taskService.getAllTasks();
      setTasks(data);
    } catch (err) {
      setError('Không thể tải danh sách task. Vui lòng kiểm tra kết nối API.');
      console.error('Error fetching tasks:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  useEffect(() => {
    const fetchFilteredTasks = async () => {
      let filtered = tasks;

      if (currentFilter === 'InProgress') {
        filtered = await taskService.getTasksByStatus(0);
      } else if (currentFilter === 'Completed') {
        filtered = await taskService.getTasksByStatus(1);
      }
      
      setFilteredTasks(filtered);
    }

    fetchFilteredTasks();
  }, [tasks, currentFilter]);

  const handleAddTask = async (taskDto: CreateTaskDto) => {
    try {
      setIsLoading(true);
      setError(null);
      await taskService.createTask(taskDto);
      
      fetchTasks();
    } catch (err) {
      setError('Không thể thêm task. Vui lòng thử lại.');
      console.error('Error creating task:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateTask = async (id: number, taskDto: UpdateTaskDto) => {
    try {
      setIsLoading(true);
      setError(null);
      await taskService.updateTask(id, taskDto);
      
      fetchTasks();
    } catch (err) {
      setError('Không thể cập nhật task. Vui lòng thử lại.');
      console.error('Error updating task:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteTask = async (id: number) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa task này?')) return;

    try {
      setIsLoading(true);
      setError(null);
      await taskService.deleteTask(id);
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError('Không thể xóa task. Vui lòng thử lại.');
      console.error('Error deleting task:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const taskCounts = {
    All: tasks.length,
    InProgress: tasks.filter((t) => t.statusText === 'InProgress').length,
    Completed: tasks.filter((t) => t.statusText === 'Completed').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            📝 Quản Lý Task Cá Nhân
          </h1>
          <p className="text-indigo-700 font-medium">Tổ chức công việc hiệu quả hơn</p>
        </header>

        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 text-red-800 px-4 py-3 rounded-lg shadow-md">
            {error}
            <button
              onClick={() => setError(null)}
              className="float-right font-bold text-red-600 hover:text-red-800"
            >
              ×
            </button>
          </div>
        )}

        <TaskForm onSubmit={handleAddTask} isLoading={isLoading} />

        <TaskFilter
          currentFilter={currentFilter}
          onFilterChange={setCurrentFilter}
          taskCounts={taskCounts}
        />

        <TaskList
          tasks={filteredTasks}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default App;
