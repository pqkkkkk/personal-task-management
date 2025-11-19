using task_api.DTOs;
using task_api.Models;
using task_api.Repositories;
using TaskStatus = task_api.Models.TaskStatus;

namespace task_api.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;

        public TaskService(ITaskRepository taskRepository)
        {
            _taskRepository = taskRepository;
        }

        public async Task<IEnumerable<TaskItemDto>> GetAllTasksAsync()
        {
            var tasks = await _taskRepository.GetAllAsync();
            return tasks.Select(MapToDto);
        }

        public async Task<IEnumerable<TaskItemDto>> GetTasksByStatusAsync(TaskStatus status)
        {
            var tasks = await _taskRepository.GetByStatusAsync(status);
            return tasks.Select(MapToDto);
        }

        public async Task<TaskItemDto?> GetTaskByIdAsync(int id)
        {
            var task = await _taskRepository.GetByIdAsync(id);
            return task == null ? null : MapToDto(task);
        }

        public async Task<TaskItemDto> CreateTaskAsync(CreateTaskItemDto createTaskDto)
        {
            var task = new TaskItem
            {
                Title = createTaskDto.Title,
                Description = createTaskDto.Description,
                Status = createTaskDto.Status
            };

            var createdTask = await _taskRepository.CreateAsync(task);
            return MapToDto(createdTask);
        }

        public async Task<TaskItemDto?> UpdateTaskAsync(int id, UpdateTaskItemDto updateTaskDto)
        {
            var existingTask = await _taskRepository.GetByIdAsync(id);
            if (existingTask == null)
            {
                return null;
            }

            // Update only provided fields
            if (updateTaskDto.Title != null)
            {
                existingTask.Title = updateTaskDto.Title;
            }

            if (updateTaskDto.Description != null)
            {
                existingTask.Description = updateTaskDto.Description;
            }

            if (updateTaskDto.Status.HasValue)
            {
                existingTask.Status = updateTaskDto.Status.Value;
            }

            var updatedTask = await _taskRepository.UpdateAsync(id, existingTask);
            return updatedTask == null ? null : MapToDto(updatedTask);
        }

        public async Task<bool> DeleteTaskAsync(int id)
        {
            return await _taskRepository.DeleteAsync(id);
        }

        private static TaskItemDto MapToDto(TaskItem task)
        {
            return new TaskItemDto
            {
                Id = task.Id,
                Title = task.Title,
                Description = task.Description,
                Status = task.Status,
                CreatedAt = task.CreatedAt,
                UpdatedAt = task.UpdatedAt
            };
        }
    }
}
